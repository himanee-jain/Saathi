
/* =========================================
   SAATHI SETTINGS
   11 Languages | Display + Voice Preferences
========================================= */

(() => {
    "use strict";

    const languageSelect = document.getElementById("uiLanguage");
    const headerLanguage = document.getElementById("pageLanguage");
    const voiceSelect = document.getElementById("voicePreference");
    const notificationButton =
        document.getElementById("notificationPermission");
    const message = document.getElementById("settingsMessage");

    if (
        !languageSelect ||
        !headerLanguage ||
        !voiceSelect ||
        !notificationButton ||
        !message
    ) {
        console.error("Saathi Settings: Required elements are missing.");
        return;
    }

    const supportedLanguages = [
        "en", "hi", "mr", "bn", "ta", "te",
        "gu", "kn", "ml", "pa", "or"
    ];

    const validVoices = [
        "hi-IN-female",
        "en-IN-female",
        "en-IN-male"
    ];

    let currentLanguage = "en";

    const savedLanguage =
        localStorage.getItem("saathiUILanguage") || "en";

    const savedVoice =
        localStorage.getItem("saathiVoicePreference") ||
        "en-IN-female";

    currentLanguage = supportedLanguages.includes(savedLanguage)
        ? savedLanguage
        : "en";

    voiceSelect.value = validVoices.includes(savedVoice)
        ? savedVoice
        : "en-IN-female";


    // =====================================
    // APPLY SETTINGS TRANSLATIONS
    // =====================================

    function translateSettings(language) {

        const dictionaries = window.saathiSettingsTranslations;

        if (!dictionaries) {
            console.error(
                "Saathi Settings translations were not loaded."
            );
            return;
        }

        const selectedLanguage =
            dictionaries[language] ? language : "en";

        const translation = dictionaries[selectedLanguage];

        document.querySelectorAll("[data-settings-i18n]")
            .forEach(element => {

                const key = element.getAttribute(
                    "data-settings-i18n"
                );

                const translatedText =
                    translation[key] ?? dictionaries.en[key];

                if (translatedText !== undefined) {
                    element.textContent = translatedText;
                }
            });

        document.documentElement.lang = selectedLanguage;

        currentLanguage = selectedLanguage;

        languageSelect.value = selectedLanguage;
        headerLanguage.value = selectedLanguage;

        // Keep the application's shared language preference updated.
        localStorage.setItem(
            "saathiUILanguage",
            selectedLanguage
        );

        updateNotificationButton();
    }


    // =====================================
    // TRANSLATED STATUS MESSAGES
    // =====================================

    function getTranslation(key) {

        const dictionaries = window.saathiSettingsTranslations;

        if (!dictionaries) return key;

        return (
            dictionaries[currentLanguage]?.[key] ??
            dictionaries.en?.[key] ??
            key
        );
    }

    function showMessage(key) {

        message.textContent = getTranslation(key);
        message.hidden = false;
    }


    // =====================================
    // NOTIFICATION BUTTON
    // =====================================

    function updateNotificationButton() {

        if (
            "Notification" in window &&
            Notification.permission === "granted"
        ) {
            notificationButton.textContent =
                getTranslation("enabled");
        } else {
            notificationButton.textContent =
                getTranslation("enableNotifications");
        }
    }


    // =====================================
    // SAVE DISPLAY LANGUAGE
    // =====================================

    function saveLanguage(language) {

        const selected = supportedLanguages.includes(language)
            ? language
            : "en";

        localStorage.setItem(
            "saathiUILanguage",
            selected
        );

        translateSettings(selected);

        showMessage("savedLanguage");
    }

    languageSelect.addEventListener("change", () => {
        saveLanguage(languageSelect.value);
    });

    headerLanguage.addEventListener("change", () => {
        saveLanguage(headerLanguage.value);
    });


    // =====================================
    // SAVE VOICE PREFERENCE
    // =====================================

    voiceSelect.addEventListener("change", () => {

        if (!validVoices.includes(voiceSelect.value)) {
            return;
        }

        localStorage.setItem(
            "saathiVoicePreference",
            voiceSelect.value
        );

        showMessage("savedVoice");
    });


    // =====================================
    // ENABLE BROWSER NOTIFICATIONS
    // =====================================

    notificationButton.addEventListener("click", async () => {

        if (!("Notification" in window)) {
            showMessage("unsupported");
            return;
        }

        if (Notification.permission === "granted") {
            showMessage("enabled");
            return;
        }

        if (Notification.permission === "denied") {
            showMessage("denied");
            return;
        }

        try {

            const permission =
                await Notification.requestPermission();

            if (permission === "granted") {
                showMessage("enabled");
            } else {
                showMessage("denied");
            }

        } catch (error) {

            console.error(
                "Notification permission error:",
                error
            );

            showMessage("error");
        }

        updateNotificationButton();
    });


    // =====================================
    // INITIALIZE SETTINGS
    // =====================================

    translateSettings(currentLanguage);

})();
