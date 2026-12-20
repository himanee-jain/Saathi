
package com.saathi.app.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "reminder_schedules")
public class ReminderSchedule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 40)
    private String category;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false)
    private LocalTime reminderTime;

    @Column(name = "reminder_date")
private LocalDate reminderDate;

@Column(length = 500)
private String notes;

    @Column(nullable = false)
    private boolean enabled = true;

    private LocalDate lastTriggeredDate;

    public ReminderSchedule() {}

    public ReminderSchedule(User user, String category,
                            String title, LocalTime reminderTime) {
        this.user = user;
        this.category = category;
        this.title = title;
        this.reminderTime = reminderTime;
        this.enabled = true;
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public String getCategory() { return category; }
    public String getTitle() { return title; }
    public LocalTime getReminderTime() { return reminderTime; }
    public boolean isEnabled() { return enabled; }
    public LocalDate getLastTriggeredDate() { return lastTriggeredDate; }
public LocalDate getReminderDate() {
    return reminderDate;
}

public String getNotes() {
    return notes;
}

public void setNotes(String notes) {
    this.notes = notes;
}

public void setReminderDate(LocalDate reminderDate) {
    this.reminderDate = reminderDate;
}
    public void setUser(User user) { this.user = user; }
    public void setCategory(String category) { this.category = category; }
    public void setTitle(String title) { this.title = title; }
    public void setReminderTime(LocalTime reminderTime) {
        this.reminderTime = reminderTime;
    }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }
    public void setLastTriggeredDate(LocalDate date) {
        this.lastTriggeredDate = date;
    }
}
