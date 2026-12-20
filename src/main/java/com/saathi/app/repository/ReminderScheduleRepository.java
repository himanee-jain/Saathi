package com.saathi.app.repository;

import com.saathi.app.entity.ReminderSchedule;
import com.saathi.app.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReminderScheduleRepository
        extends JpaRepository<ReminderSchedule, Long> {

    List<ReminderSchedule> findByUserOrderByReminderTimeAsc(User user);

    List<ReminderSchedule> findByEnabledTrue();

    void deleteByUser(User user);
}