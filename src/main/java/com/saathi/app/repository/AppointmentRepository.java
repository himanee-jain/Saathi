
package com.saathi.app.repository;

import com.saathi.app.entity.Appointment;
import com.saathi.app.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {

    // Get all appointments belonging to a user
    List<Appointment> findByUserOrderByAppointmentDateAscAppointmentTimeAsc(
            User user
    );

    // Find a specific appointment belonging to a user
    Optional<Appointment> findByIdAndUser(Long id, User user);

    // Get upcoming appointments
    List<Appointment> findByUserAndCompletedFalseOrderByAppointmentDateAscAppointmentTimeAsc(
            User user
    );

    // Find appointments whose reminders still need to be sent
    List<Appointment> findByReminderEnabledTrueAndReminderSentFalseAndCompletedFalse();
}
