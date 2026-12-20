
package com.saathi.app.repository;

import com.saathi.app.entity.ReminderEvent;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface ReminderEventRepository
        extends JpaRepository<ReminderEvent, Long> {

    List<ReminderEvent> findByStatusAndNextFollowUpAtLessThanEqual(
            String status,
            LocalDateTime time
    );

    List<ReminderEvent> findByUserIdAndStatusOrderByCreatedAtDesc(
            Long userId,
            String status
    );

    List<ReminderEvent> findByUserIdAndStatus(
            Long userId,
            String status
    );

    List<ReminderEvent> findByUserIdAndStatusAndCategoryNotOrderByCreatedAtDesc(
        Long userId,
        String status,
        String category
);
}
