
package com.saathi.app.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 40)
    private String type;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, length = 1000)
    private String message;

    private Long relatedId;

    @Column(nullable = false)
    private boolean actionRequired = false;

    @Column(name = "is_read", nullable = false)
private boolean read = false;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    public Notification() {}

    public Notification(
            User user,
            String type,
            String title,
            String message,
            Long relatedId,
            boolean actionRequired) {

        this.user = user;
        this.type = type;
        this.title = title;
        this.message = message;
        this.relatedId = relatedId;
        this.actionRequired = actionRequired;
        this.read = false;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public String getType() { return type; }
    public String getTitle() { return title; }
    public String getMessage() { return message; }
    public Long getRelatedId() { return relatedId; }
    public boolean isActionRequired() { return actionRequired; }
    public boolean isRead() { return read; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setRead(boolean read) {
        this.read = read;
    }

    public void setActionRequired(boolean actionRequired) {
        this.actionRequired = actionRequired;
    }
}
