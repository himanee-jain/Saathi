
package com.saathi.app.Controller;

import com.saathi.app.dto.ReminderScheduleRequest;
import com.saathi.app.entity.ReminderSchedule;
import com.saathi.app.service.ReminderScheduleService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reminders/schedules")
@CrossOrigin("*")
public class ReminderScheduleController {

    private final ReminderScheduleService service;

    public ReminderScheduleController(ReminderScheduleService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<?> create(
            @RequestBody ReminderScheduleRequest request) {
        try {
            return ResponseEntity.ok(service.save(request));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getAll(@PathVariable Long userId) {
        try {
            List<ReminderSchedule> schedules = service.getSchedules(userId);
            return ResponseEntity.ok(schedules);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @PutMapping("/{scheduleId}")
    public ResponseEntity<?> update(
            @PathVariable Long scheduleId,
            @RequestBody ReminderScheduleRequest request) {
        try {
            return ResponseEntity.ok(service.update(scheduleId, request));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @DeleteMapping("/{scheduleId}/{userId}")
    public ResponseEntity<?> delete(
            @PathVariable Long scheduleId,
            @PathVariable Long userId) {
        try {
            service.delete(scheduleId, userId);
            return ResponseEntity.ok("Reminder schedule deleted.");
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }
}
