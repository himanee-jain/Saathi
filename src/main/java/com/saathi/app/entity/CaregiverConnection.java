
package com.saathi.app.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "caregiver_connections")
public class CaregiverConnection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "caregiver_id", nullable = false)
    private User caregiver;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "elder_id", nullable = false)
    private User elder;

    @Column(nullable = false, length = 50)
    private String relationship;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private ConnectionStatus status = ConnectionStatus.PENDING;

    @Column(nullable = false)
    private LocalDateTime requestedAt = LocalDateTime.now();

    private LocalDateTime respondedAt;

    protected CaregiverConnection() {
    }

    public CaregiverConnection(
            User caregiver,
            User elder,
            String relationship
    ) {
        this.caregiver = caregiver;
        this.elder = elder;
        this.relationship = relationship;
        this.status = ConnectionStatus.PENDING;
        this.requestedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public User getCaregiver() {
        return caregiver;
    }

    public User getElder() {
        return elder;
    }

    public String getRelationship() {
        return relationship;
    }

    public ConnectionStatus getStatus() {
        return status;
    }

    public LocalDateTime getRequestedAt() {
        return requestedAt;
    }

    public LocalDateTime getRespondedAt() {
        return respondedAt;
    }

    public void setStatus(ConnectionStatus status) {
        this.status = status;
        this.respondedAt = LocalDateTime.now();
    }
}
