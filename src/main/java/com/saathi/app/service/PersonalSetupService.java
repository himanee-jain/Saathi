package com.saathi.app.service;

import com.saathi.app.dto.PersonalSetupRequest;
import com.saathi.app.entity.PersonalSetup;
import com.saathi.app.entity.ReminderSchedule;
import com.saathi.app.entity.User;
import com.saathi.app.repository.PersonalSetupRepository;
import com.saathi.app.repository.ReminderScheduleRepository;
import com.saathi.app.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PersonalSetupService {

    private final PersonalSetupRepository setupRepository;
    private final UserRepository userRepository;
    private final ReminderScheduleRepository scheduleRepository;

    public PersonalSetupService(
            PersonalSetupRepository setupRepository,
            UserRepository userRepository,
            ReminderScheduleRepository scheduleRepository) {

        this.setupRepository = setupRepository;
        this.userRepository = userRepository;
        this.scheduleRepository = scheduleRepository;
    }

    @Transactional
    public PersonalSetup saveSetup(PersonalSetupRequest request) {

        if (request.getUserId() == null) {
            throw new IllegalArgumentException("User ID is required.");
        }

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found."));

        PersonalSetup setup = setupRepository.findByUserId(user.getId())
                .orElseGet(() -> new PersonalSetup(user));

        setup.setRoutine(
                chooseTime(request.getWakeTime(), setup.getWakeTime()),
                chooseTime(request.getBreakfastTime(), setup.getBreakfastTime()),
                chooseTime(request.getLunchTime(), setup.getLunchTime()),
                chooseTime(request.getDinnerTime(), setup.getDinnerTime()),
                chooseTime(request.getBedTime(), setup.getBedTime()),
                chooseTime(request.getCheckInTime(), setup.getCheckInTime())
        );

        setup.setReminders(
                choose(request.getMealReminders(), setup.isMealReminders()),
                choose(request.getHydrationReminders(), setup.isHydrationReminders()),
                choose(request.getMedicineReminders(), setup.isMedicineReminders()),
                choose(request.getMovementReminders(), setup.isMovementReminders()),
                choose(request.getGreetingReminders(), setup.isGreetingReminders()),
                choose(request.getWellnessCheckIns(), setup.isWellnessCheckIns())
        );

        LocalTime hydrationStart = chooseTime(
                request.getHydrationStartTime(), setup.getHydrationStartTime());

        LocalTime hydrationEnd = chooseTime(
                request.getHydrationEndTime(), setup.getHydrationEndTime());

        Integer hydrationInterval =
                request.getHydrationIntervalMinutes() != null
                        ? request.getHydrationIntervalMinutes()
                        : setup.getHydrationIntervalMinutes();

        LocalTime movementStart = chooseTime(
                request.getMovementStartTime(), setup.getMovementStartTime());

        LocalTime movementEnd = chooseTime(
                request.getMovementEndTime(), setup.getMovementEndTime());

        Integer movementInterval =
                request.getMovementIntervalMinutes() != null
                        ? request.getMovementIntervalMinutes()
                        : setup.getMovementIntervalMinutes();

        String medicineTimes = request.getMedicineTimes() != null
                ? normalizeMedicineTimes(request.getMedicineTimes())
                : setup.getMedicineTimes();

        validateInterval(
                setup.isHydrationReminders(),
                hydrationStart,
                hydrationEnd,
                hydrationInterval,
                "Hydration"
        );

        validateInterval(
                setup.isMovementReminders(),
                movementStart,
                movementEnd,
                movementInterval,
                "Movement"
        );

        if (setup.isMedicineReminders()
                && (medicineTimes == null || medicineTimes.isBlank())) {
            throw new IllegalArgumentException(
                    "Please add at least one medicine reminder time.");
        }

        setup.setHydrationSchedule(
                hydrationStart, hydrationEnd, hydrationInterval);

        setup.setMovementSchedule(
                movementStart, movementEnd, movementInterval);

        setup.setMedicineTimes(medicineTimes);

        if (request.getNotificationsEnabled() != null) {
            setup.setNotificationsEnabled(
                    request.getNotificationsEnabled());
        }

        if (Boolean.TRUE.equals(request.getSetupConsent())) {
            setup.setSetupConsent(true);
        }

        Integer step = request.getCurrentStep();

        if (step != null) {
            setup.setCurrentStep(step);
        }

        PersonalSetup saved = setupRepository.save(setup);

        // Create or update the user's actual reminder schedules.
        synchronizeReminderSchedules(saved);

        boolean completed =
        saved.isSetupConsent()
        && saved.isNotificationsEnabled()
        && saved.getCurrentStep() >= 5;

if (completed && !user.isSetupCompleted()) {
    user.setSetupCompleted(true);
}
        userRepository.save(user);

        return saved;
    }

    private void synchronizeReminderSchedules(PersonalSetup setup) {

        User user = setup.getUser();

        List<ReminderSchedule> existing =
                scheduleRepository.findByUserOrderByReminderTimeAsc(user);

        // Disable old schedules first. Matching schedules are re-enabled below.
        existing.forEach(schedule -> schedule.setEnabled(false));

        if (!setup.isNotificationsEnabled()) {
            scheduleRepository.saveAll(existing);
            return;
        }

        List<ScheduleSpec> desired = new ArrayList<>();

        // Meal reminders.
        if (setup.isMealReminders()) {
            add(desired, "MEAL", "Breakfast", setup.getBreakfastTime());
            add(desired, "MEAL", "Lunch", setup.getLunchTime());
            add(desired, "MEAL", "Dinner", setup.getDinnerTime());
        }

        // Greeting reminder at the selected wake-up time.
        if (setup.isGreetingReminders()) {
            add(desired, "GREETING", "Good morning", setup.getWakeTime());
        }

        // Daily wellness check-in.
        if (setup.isWellnessCheckIns()) {
            add(desired, "WELLNESS", "Daily wellness check-in",
                    setup.getCheckInTime());
        }

        // Repeating hydration reminders.
        if (setup.isHydrationReminders()) {
            addRepeated(
                    desired,
                    "HYDRATION",
                    "Time to drink water",
                    setup.getHydrationStartTime(),
                    setup.getHydrationEndTime(),
                    setup.getHydrationIntervalMinutes()
            );
        }

        // Medicine reminders at all selected times.
        if (setup.isMedicineReminders()
                && setup.getMedicineTimes() != null) {

            for (String value : setup.getMedicineTimes().split(",")) {
                if (!value.isBlank()) {
                    desired.add(new ScheduleSpec(
                            "MEDICINE",
                            "Medicine reminder",
                            LocalTime.parse(value.trim())
                    ));
                }
            }
        }

        // Repeating movement reminders.
        if (setup.isMovementReminders()) {
            addRepeated(
                    desired,
                    "MOVEMENT",
                    "Time to move",
                    setup.getMovementStartTime(),
                    setup.getMovementEndTime(),
                    setup.getMovementIntervalMinutes()
            );
        }

        for (ScheduleSpec spec : desired) {

            ReminderSchedule matching = existing.stream()
                    .filter(schedule ->
                            schedule.getCategory().equals(spec.category())
                            && schedule.getTitle().equals(spec.title())
                            && schedule.getReminderTime().equals(spec.time()))
                    .findFirst()
                    .orElse(null);

            if (matching != null) {
                matching.setEnabled(true);
            } else {
                existing.add(new ReminderSchedule(
                        user,
                        spec.category(),
                        spec.title(),
                        spec.time()
                ));
            }
        }

        scheduleRepository.saveAll(existing);
    }

    private void add(
            List<ScheduleSpec> schedules,
            String category,
            String title,
            LocalTime time) {

        if (time != null) {
            schedules.add(new ScheduleSpec(category, title, time));
        }
    }

    private void addRepeated(
            List<ScheduleSpec> schedules,
            String category,
            String title,
            LocalTime start,
            LocalTime end,
            Integer interval) {

        if (start == null || end == null || interval == null) {
            return;
        }

        LocalTime time = start;

        while (!time.isAfter(end)) {
            schedules.add(new ScheduleSpec(category, title, time));
            time = time.plusMinutes(interval);
        }
    }

    private record ScheduleSpec(
            String category,
            String title,
            LocalTime time) {
    }

    private void validateInterval(
            boolean enabled,
            LocalTime start,
            LocalTime end,
            Integer interval,
            String name) {

        if (!enabled) return;

        if (start == null || end == null || interval == null) {
            throw new IllegalArgumentException(
                    name + " reminder requires start time, end time and interval.");
        }

        if (!start.isBefore(end)) {
            throw new IllegalArgumentException(
                    name + " end time must be after start time.");
        }

        if (interval < 15 || interval > 1440) {
            throw new IllegalArgumentException(
                    name + " interval must be between 15 and 1440 minutes.");
        }
    }

    private String normalizeMedicineTimes(String value) {

        if (value.isBlank()) return null;

        try {
            return Arrays.stream(value.split(","))
                    .map(String::trim)
                    .filter(s -> !s.isBlank())
                    .map(LocalTime::parse)
                    .distinct()
                    .sorted()
                    .map(LocalTime::toString)
                    .collect(Collectors.joining(","));

        } catch (DateTimeParseException exception) {
            throw new IllegalArgumentException(
                    "Medicine times must use HH:mm format, separated by commas.");
        }
    }

    private LocalTime chooseTime(String incoming, LocalTime existing) {

        if (incoming == null) return existing;
        if (incoming.isBlank()) return null;

        try {
            return LocalTime.parse(incoming);
        } catch (DateTimeParseException exception) {
            throw new IllegalArgumentException(
                    "Invalid time format. Use HH:mm.");
        }
    }

    private boolean choose(Boolean incoming, boolean existing) {
        return incoming != null ? incoming : existing;
    }
}