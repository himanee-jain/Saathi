
package com.saathi.app.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(
    name = "users",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_users_email",
            columnNames = "email"
        )
    }
)
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, unique = true, length = 254)
    private String email;

    @Column(nullable = false, length = 10)
    private String mobile;

    @Column(nullable = false)
    private LocalDate dateOfBirth;

    @Column(nullable = false, length = 30)
    private String gender;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AccountType accountType;

    @Column(nullable = false, length = 20)
    private String assistantLanguage;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private boolean termsConsent;

    @Column(nullable = false)
    private boolean notificationConsent;

    // Tracks whether Personal Setup is completed
    @Column(nullable = false)
    private boolean setupCompleted = false;

    protected User() {
    }

    public User(
            String fullName,
            String email,
            String mobile,
            LocalDate dateOfBirth,
            String gender,
            AccountType accountType,
            String assistantLanguage,
            String password,
            boolean termsConsent,
            boolean notificationConsent
    ) {
        this.fullName = fullName;
        this.email = email;
        this.mobile = mobile;
        this.dateOfBirth = dateOfBirth;
        this.gender = gender;
        this.accountType = accountType;
        this.assistantLanguage = assistantLanguage;
        this.password = password;
        this.termsConsent = termsConsent;
        this.notificationConsent = notificationConsent;
        this.setupCompleted = false;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getMobile() {
        return mobile;
    }

    public LocalDate getDateOfBirth() {
        return dateOfBirth;
    }

    public String getGender() {
        return gender;
    }

    public AccountType getAccountType() {
        return accountType;
    }

    public String getAssistantLanguage() {
        return assistantLanguage;
    }

    public String getPassword() {
        return password;
    }

    public boolean isTermsConsent() {
        return termsConsent;
    }

    public boolean isNotificationConsent() {
        return notificationConsent;
    }

    public boolean isSetupCompleted() {
        return setupCompleted;
    }

    public void setSetupCompleted(boolean setupCompleted) {
        this.setupCompleted = setupCompleted;
    }
}
