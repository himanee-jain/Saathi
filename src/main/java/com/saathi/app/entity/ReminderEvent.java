
package com.saathi.app.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "reminder_events")
public class ReminderEvent {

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

    @Column(nullable = false, length = 500)
    private String message;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime nextFollowUpAt;

    @Column(nullable = false)
    private int followUpCount = 0;

    @Column(nullable = false, length = 20)
    private String status = "PENDING";

    public ReminderEvent() {}

    public ReminderEvent(User user, String category, String title,
                         String message, LocalDateTime createdAt) {
        this.user = user;
        this.category = category;
        this.title = title;
        this.message = message;
        this.createdAt = createdAt;
        this.nextFollowUpAt = createdAt.plusMinutes(20);
        this.status = "PENDING";
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public String getCategory() { return category; }
    public String getTitle() { return title; }
    public String getMessage() { return message; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getNextFollowUpAt() { return nextFollowUpAt; }
    public int getFollowUpCount() { return followUpCount; }
    public String getStatus() { return status; }

    public void setFollowUpCount(int count) { this.followUpCount = count; }
    public void setNextFollowUpAt(LocalDateTime time) {
        this.nextFollowUpAt = time;
    }
    public void setStatus(String status) { this.status = status; }
}
