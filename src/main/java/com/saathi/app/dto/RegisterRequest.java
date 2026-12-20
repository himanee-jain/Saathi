
package com.saathi.app.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class RegisterRequest {

    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 100)
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "Enter a valid email address")
    @Size(max = 254)
    private String email;

    @NotBlank(message = "Mobile number is required")
    @Pattern(
        regexp = "^[6-9][0-9]{9}$",
        message = "Enter a valid 10-digit Indian mobile number"
    )
    private String mobile;

    @NotNull(message = "Date of birth is required")
    @Past(message = "Date of birth must be in the past")
    private LocalDate dateOfBirth;

    @NotBlank(message = "Gender is required")
    private String gender;

    @NotBlank(message = "Account type is required")
    @Pattern(
        regexp = "^(elder|individual|caregiver)$",
        message = "Select a valid account type"
    )
    private String accountType;

    // Optional for backward compatibility.
    // New registrations use English as the temporary default.
    private String assistantLanguage;

    @NotBlank(message = "Password is required")
    @Pattern(
        regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9\\s])\\S{8,64}$",
        message = "Password must contain uppercase, lowercase, number and special character"
    )
    private String password;

    @NotNull(message = "Terms consent is required")
    private Boolean termsConsent;

    @NotNull(message = "Notification consent is required")
    private Boolean notificationConsent;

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

    public String getAccountType() {
        return accountType;
    }

    public String getAssistantLanguage() {
        return assistantLanguage == null || assistantLanguage.isBlank()
                ? "english"
                : assistantLanguage;
    }

    public String getPassword() {
        return password;
    }

    public Boolean getTermsConsent() {
        return termsConsent;
    }

    public Boolean getNotificationConsent() {
        return notificationConsent;
    }
}
