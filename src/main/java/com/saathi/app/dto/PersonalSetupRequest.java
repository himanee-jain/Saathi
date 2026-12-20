
package com.saathi.app.dto;

public class PersonalSetupRequest {

    private Long userId;
    private Integer currentStep;

    private String wakeTime;
    private String breakfastTime;
    private String lunchTime;
    private String dinnerTime;
    private String bedTime;
    private String checkInTime;

    private Boolean mealReminders;
    private Boolean hydrationReminders;
    private Boolean medicineReminders;
    private Boolean movementReminders;
    private Boolean greetingReminders;
    private Boolean wellnessCheckIns;

    // Hydration schedule
    private String hydrationStartTime;
    private String hydrationEndTime;
    private Integer hydrationIntervalMinutes;

    // Multiple medicine times, e.g. 08:00,13:00,20:00
    private String medicineTimes;

    // Movement schedule
    private String movementStartTime;
    private String movementEndTime;
    private Integer movementIntervalMinutes;

    private Boolean notificationsEnabled;
    private Boolean setupConsent;

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getCurrentStep() { return currentStep; }
    public void setCurrentStep(Integer currentStep) { this.currentStep = currentStep; }

    public String getWakeTime() { return wakeTime; }
    public void setWakeTime(String wakeTime) { this.wakeTime = wakeTime; }

    public String getBreakfastTime() { return breakfastTime; }
    public void setBreakfastTime(String breakfastTime) { this.breakfastTime = breakfastTime; }

    public String getLunchTime() { return lunchTime; }
    public void setLunchTime(String lunchTime) { this.lunchTime = lunchTime; }

    public String getDinnerTime() { return dinnerTime; }
    public void setDinnerTime(String dinnerTime) { this.dinnerTime = dinnerTime; }

    public String getBedTime() { return bedTime; }
    public void setBedTime(String bedTime) { this.bedTime = bedTime; }

    public String getCheckInTime() { return checkInTime; }
    public void setCheckInTime(String checkInTime) { this.checkInTime = checkInTime; }

    public Boolean getMealReminders() { return mealReminders; }
    public void setMealReminders(Boolean mealReminders) { this.mealReminders = mealReminders; }

    public Boolean getHydrationReminders() { return hydrationReminders; }
    public void setHydrationReminders(Boolean hydrationReminders) { this.hydrationReminders = hydrationReminders; }

    public Boolean getMedicineReminders() { return medicineReminders; }
    public void setMedicineReminders(Boolean medicineReminders) { this.medicineReminders = medicineReminders; }

    public Boolean getMovementReminders() { return movementReminders; }
    public void setMovementReminders(Boolean movementReminders) { this.movementReminders = movementReminders; }

    public Boolean getGreetingReminders() { return greetingReminders; }
    public void setGreetingReminders(Boolean greetingReminders) { this.greetingReminders = greetingReminders; }

    public Boolean getWellnessCheckIns() { return wellnessCheckIns; }
    public void setWellnessCheckIns(Boolean wellnessCheckIns) { this.wellnessCheckIns = wellnessCheckIns; }

    public String getHydrationStartTime() { return hydrationStartTime; }
    public void setHydrationStartTime(String value) { this.hydrationStartTime = value; }

    public String getHydrationEndTime() { return hydrationEndTime; }
    public void setHydrationEndTime(String value) { this.hydrationEndTime = value; }

    public Integer getHydrationIntervalMinutes() { return hydrationIntervalMinutes; }
    public void setHydrationIntervalMinutes(Integer value) { this.hydrationIntervalMinutes = value; }

    public String getMedicineTimes() { return medicineTimes; }
    public void setMedicineTimes(String medicineTimes) { this.medicineTimes = medicineTimes; }

    public String getMovementStartTime() { return movementStartTime; }
    public void setMovementStartTime(String value) { this.movementStartTime = value; }

    public String getMovementEndTime() { return movementEndTime; }
    public void setMovementEndTime(String value) { this.movementEndTime = value; }

    public Integer getMovementIntervalMinutes() { return movementIntervalMinutes; }
    public void setMovementIntervalMinutes(Integer value) { this.movementIntervalMinutes = value; }

    public Boolean getNotificationsEnabled() { return notificationsEnabled; }
    public void setNotificationsEnabled(Boolean value) { this.notificationsEnabled = value; }

    public Boolean getSetupConsent() { return setupConsent; }
    public void setSetupConsent(Boolean value) { this.setupConsent = value; }
}
