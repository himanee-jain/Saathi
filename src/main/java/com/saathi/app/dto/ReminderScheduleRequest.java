package com.saathi.app.dto;

public class ReminderScheduleRequest {

    private Long userId;
    private String category;
    private String title;
    private String reminderTime;
    private String notes;
    private String reminderDate;
    private Boolean enabled;

    public Long getUserId() {
        return userId;
    }

    public String getCategory() {
        return category;
    }

    public String getTitle() {
        return title;
    }

    public String getReminderTime() {
        return reminderTime;
    }

    public String getReminderDate() {
        return reminderDate;
    }

    public String getNotes() {
    return notes;
}

    public Boolean getEnabled() {
        return enabled;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setReminderTime(String reminderTime) {
        this.reminderTime = reminderTime;
    }

    public void setReminderDate(String reminderDate) {
        this.reminderDate = reminderDate;
    }

    public void setNotes(String notes) {
    this.notes = notes;
}

    public void setEnabled(Boolean enabled) {
        this.enabled = enabled;
    }
}