
package com.saathi.app.dto;

import java.time.LocalTime;
import java.util.List;

public class DashboardResponse {

    private Long userId;
    private String fullName;
    private String email;
    private String accountType;
    private String assistantLanguage;
    private boolean setupCompleted;

    private Integer currentStep;

    private LocalTime wakeTime;
    private LocalTime breakfastTime;
    private LocalTime lunchTime;
    private LocalTime dinnerTime;
    private LocalTime bedTime;
    private LocalTime checkInTime;

    private boolean mealReminders;
    private boolean hydrationReminders;
    private boolean medicineReminders;
    private boolean movementReminders;
    private boolean greetingReminders;
    private boolean wellnessCheckIns;

    private boolean notificationsEnabled;

    private List<CareCircleMember> careCircleMembers;

    public DashboardResponse() {
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getAccountType() {
        return accountType;
    }

    public void setAccountType(String accountType) {
        this.accountType = accountType;
    }

    public String getAssistantLanguage() {
        return assistantLanguage;
    }

    public void setAssistantLanguage(String assistantLanguage) {
        this.assistantLanguage = assistantLanguage;
    }

    public boolean isSetupCompleted() {
        return setupCompleted;
    }

    public void setSetupCompleted(boolean setupCompleted) {
        this.setupCompleted = setupCompleted;
    }

    public Integer getCurrentStep() {
        return currentStep;
    }

    public void setCurrentStep(Integer currentStep) {
        this.currentStep = currentStep;
    }

    public LocalTime getWakeTime() {
        return wakeTime;
    }

    public void setWakeTime(LocalTime wakeTime) {
        this.wakeTime = wakeTime;
    }

    public LocalTime getBreakfastTime() {
        return breakfastTime;
    }

    public void setBreakfastTime(LocalTime breakfastTime) {
        this.breakfastTime = breakfastTime;
    }

    public LocalTime getLunchTime() {
        return lunchTime;
    }

    public void setLunchTime(LocalTime lunchTime) {
        this.lunchTime = lunchTime;
    }

    public LocalTime getDinnerTime() {
        return dinnerTime;
    }

    public void setDinnerTime(LocalTime dinnerTime) {
        this.dinnerTime = dinnerTime;
    }

    public LocalTime getBedTime() {
        return bedTime;
    }

    public void setBedTime(LocalTime bedTime) {
        this.bedTime = bedTime;
    }

    public LocalTime getCheckInTime() {
        return checkInTime;
    }

    public void setCheckInTime(LocalTime checkInTime) {
        this.checkInTime = checkInTime;
    }

    public boolean isMealReminders() {
        return mealReminders;
    }

    public void setMealReminders(boolean mealReminders) {
        this.mealReminders = mealReminders;
    }

    public boolean isHydrationReminders() {
        return hydrationReminders;
    }

    public void setHydrationReminders(boolean hydrationReminders) {
        this.hydrationReminders = hydrationReminders;
    }

    public boolean isMedicineReminders() {
        return medicineReminders;
    }

    public void setMedicineReminders(boolean medicineReminders) {
        this.medicineReminders = medicineReminders;
    }

    public boolean isMovementReminders() {
        return movementReminders;
    }

    public void setMovementReminders(boolean movementReminders) {
        this.movementReminders = movementReminders;
    }

    public boolean isGreetingReminders() {
        return greetingReminders;
    }

    public void setGreetingReminders(boolean greetingReminders) {
        this.greetingReminders = greetingReminders;
    }

    public boolean isWellnessCheckIns() {
        return wellnessCheckIns;
    }

    public void setWellnessCheckIns(boolean wellnessCheckIns) {
        this.wellnessCheckIns = wellnessCheckIns;
    }

    public boolean isNotificationsEnabled() {
        return notificationsEnabled;
    }

    public void setNotificationsEnabled(boolean notificationsEnabled) {
        this.notificationsEnabled = notificationsEnabled;
    }

    public List<CareCircleMember> getCareCircleMembers() {
        return careCircleMembers;
    }

    public void setCareCircleMembers(
            List<CareCircleMember> careCircleMembers) {
        this.careCircleMembers = careCircleMembers;
    }

    public static class CareCircleMember {

        private Long connectionId;
        private Long userId;
        private String fullName;
        private String email;
        private String relationship;
        private String status;

        public Long getConnectionId() {
            return connectionId;
        }

        public void setConnectionId(Long connectionId) {
            this.connectionId = connectionId;
        }

        public Long getUserId() {
            return userId;
        }

        public void setUserId(Long userId) {
            this.userId = userId;
        }

        public String getFullName() {
            return fullName;
        }

        public void setFullName(String fullName) {
            this.fullName = fullName;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getRelationship() {
            return relationship;
        }

        public void setRelationship(String relationship) {
            this.relationship = relationship;
        }

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }
    }
}
