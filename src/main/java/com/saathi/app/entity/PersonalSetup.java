
package com.saathi.app.entity;

import jakarta.persistence.*;
import java.time.LocalTime;

@Entity
@Table(name = "personal_setups")
public class PersonalSetup {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    // Daily routine
    private LocalTime wakeTime;
    private LocalTime breakfastTime;
    private LocalTime lunchTime;
    private LocalTime dinnerTime;
    private LocalTime bedTime;
    private LocalTime checkInTime;

    // Reminder preferences
    private boolean mealReminders;
    private boolean hydrationReminders;
    private boolean medicineReminders;
    private boolean movementReminders;
    private boolean greetingReminders;
    private boolean wellnessCheckIns;

    // Hydration schedule
    private LocalTime hydrationStartTime;
    private LocalTime hydrationEndTime;
    private Integer hydrationIntervalMinutes;

    // Medicine schedule: comma-separated HH:mm values
    @Column(length = 500)
    private String medicineTimes;

    // Movement schedule
    private LocalTime movementStartTime;
    private LocalTime movementEndTime;
    private Integer movementIntervalMinutes;

    // Notifications and follow-up settings
    private boolean notificationsEnabled;
    private int noResponseWaitMinutes = 20;
    private int followUpAttempts = 2;

    private boolean setupConsent;

    @Column(nullable = false)
    private int currentStep = 1;

    protected PersonalSetup() {
    }

    public PersonalSetup(User user) {
        this.user = user;
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public int getCurrentStep() { return currentStep; }

    public LocalTime getWakeTime() { return wakeTime; }
    public LocalTime getBreakfastTime() { return breakfastTime; }
    public LocalTime getLunchTime() { return lunchTime; }
    public LocalTime getDinnerTime() { return dinnerTime; }
    public LocalTime getBedTime() { return bedTime; }
    public LocalTime getCheckInTime() { return checkInTime; }

    public boolean isMealReminders() { return mealReminders; }
    public boolean isHydrationReminders() { return hydrationReminders; }
    public boolean isMedicineReminders() { return medicineReminders; }
    public boolean isMovementReminders() { return movementReminders; }
    public boolean isGreetingReminders() { return greetingReminders; }
    public boolean isWellnessCheckIns() { return wellnessCheckIns; }

    public LocalTime getHydrationStartTime() { return hydrationStartTime; }
    public LocalTime getHydrationEndTime() { return hydrationEndTime; }
    public Integer getHydrationIntervalMinutes() { return hydrationIntervalMinutes; }
    public String getMedicineTimes() { return medicineTimes; }

    public LocalTime getMovementStartTime() { return movementStartTime; }
    public LocalTime getMovementEndTime() { return movementEndTime; }
    public Integer getMovementIntervalMinutes() { return movementIntervalMinutes; }

    public boolean isNotificationsEnabled() { return notificationsEnabled; }
    public int getNoResponseWaitMinutes() { return noResponseWaitMinutes; }
    public int getFollowUpAttempts() { return followUpAttempts; }
    public boolean isSetupConsent() { return setupConsent; }

    public void setRoutine(
            LocalTime wakeTime,
            LocalTime breakfastTime,
            LocalTime lunchTime,
            LocalTime dinnerTime,
            LocalTime bedTime,
            LocalTime checkInTime) {

        this.wakeTime = wakeTime;
        this.breakfastTime = breakfastTime;
        this.lunchTime = lunchTime;
        this.dinnerTime = dinnerTime;
        this.bedTime = bedTime;
        this.checkInTime = checkInTime;
    }

    public void setReminders(
            boolean meals,
            boolean hydration,
            boolean medicine,
            boolean movement,
            boolean greetings,
            boolean wellness) {

        this.mealReminders = meals;
        this.hydrationReminders = hydration;
        this.medicineReminders = medicine;
        this.movementReminders = movement;
        this.greetingReminders = greetings;
        this.wellnessCheckIns = wellness;
    }

    public void setHydrationSchedule(
            LocalTime start,
            LocalTime end,
            Integer interval) {

        this.hydrationStartTime = start;
        this.hydrationEndTime = end;
        this.hydrationIntervalMinutes = interval;
    }

    public void setMedicineTimes(String medicineTimes) {
        this.medicineTimes = medicineTimes;
    }

    public void setMovementSchedule(
            LocalTime start,
            LocalTime end,
            Integer interval) {

        this.movementStartTime = start;
        this.movementEndTime = end;
        this.movementIntervalMinutes = interval;
    }

    public void setCurrentStep(int currentStep) {
        if (currentStep < 1 || currentStep > 5) {
            throw new IllegalArgumentException(
                    "Current step must be between 1 and 5.");
        }
        this.currentStep = currentStep;
    }

    public void setNotificationsEnabled(boolean enabled) {
        this.notificationsEnabled = enabled;
    }

    public void setSetupConsent(boolean consent) {
        this.setupConsent = consent;
    }
}
