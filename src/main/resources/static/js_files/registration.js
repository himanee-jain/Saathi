
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. REGISTRATION PAGE TRANSLATION
    // =====================================

    const languageMap = {
        english: "en",
        hindi: "hi",
        marathi: "mr",
        bengali: "bn",
        tamil: "ta",
        telugu: "te",
        gujarati: "gu",
        kannada: "kn",
        malayalam: "ml",
        punjabi: "pa",
        odia: "or",
        en: "en",
        hi: "hi",
        mr: "mr",
        bn: "bn",
        ta: "ta",
        te: "te",
        gu: "gu",
        kn: "kn",
        ml: "ml",
        pa: "pa",
        or: "or"
    };

    const savedLanguage =
        (localStorage.getItem("saathiUILanguage") || "english")
            .trim()
            .toLowerCase();

    const currentLanguage =
        languageMap[savedLanguage] || "en";

    const allTranslations =
        window.saathiRegistrationTranslations || {};

    const translations = {
        ...(allTranslations[currentLanguage] || allTranslations.en || {})
    };

    // Match translation keys used in registration.html
    translations.regFullNamePlaceholder =
        translations.regFullNamePlaceholder ||
        translations.regNamePlaceholder;

    translations.regConfirmPasswordPlaceholder =
        translations.regConfirmPasswordPlaceholder ||
        translations.regConfirmPlaceholder;

    translations.regFormTitle =
        translations.regFormTitle ||
        translations.regTitle;

    translations.regTermsPrefix =
        translations.regTermsPrefix ||
        translations.regTerms;

    function t(key, fallback) {
        return translations[key] || fallback;
    }

    // Update text without removing nested HTML elements/icons
    function setTranslatedText(element, value) {

        const textNodes = Array.from(element.childNodes)
            .filter(node =>
                node.nodeType === Node.TEXT_NODE &&
                node.textContent.trim() !== ""
            );

        if (textNodes.length > 0) {
            textNodes[0].textContent = value;
        } else if (element.children.length === 0) {
            element.textContent = value;
        } else {
            element.insertBefore(
                document.createTextNode(value),
                element.firstChild
            );
        }
    }

    function applyRegistrationLanguage() {

        document.documentElement.lang = currentLanguage;

        // Translate visible text
        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.getAttribute("data-i18n");

            if (translations[key]) {
                setTranslatedText(element, translations[key]);
            }

        });

        // Translate placeholders
        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

            const key =
                element.getAttribute("data-i18n-placeholder");

            if (translations[key]) {
                element.placeholder = translations[key];
            }

        });

    }

    applyRegistrationLanguage();


    // =====================================
    // 2. REGISTRATION FORM
    // =====================================

    const registrationForm =
        document.getElementById("registrationForm");

    if (!registrationForm) return;

    const message =
        document.getElementById("registrationMessage");

    const submitButton =
        registrationForm.querySelector('[type="submit"]');

    const API_URL =
        "http://localhost:8080/api/auth/register";

    const emailPattern =
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,64}$/;

    const fields = [
        "fullName",
        "email",
        "mobile",
        "dateOfBirth",
        "gender",
        "accountType",
        "password",
        "confirmPassword"
    ];


    // =====================================
    // 3. ERROR AND MESSAGE HANDLING
    // =====================================

    function showError(fieldId, errorText) {

        const errorElement =
            document.getElementById(fieldId + "Error");

        const field =
            document.getElementById(fieldId);

        if (errorElement) {
            errorElement.textContent = errorText;
        }

        if (field) {
            field.setAttribute("aria-invalid", "true");
        }
    }


    function clearErrors() {

        document.querySelectorAll(".error-message").forEach(element => {
            element.textContent = "";
        });

        registrationForm.querySelectorAll("input, select").forEach(field => {
            field.removeAttribute("aria-invalid");
        });

        if (message) {
            message.textContent = "";
            message.className = "form-message";
        }
    }


    function showMessage(text, type) {

        if (!message) return;

        message.textContent = text;
        message.className = "form-message " + type;
    }


    // =====================================
    // 4. FORM VALIDATION
    // =====================================

    function validateForm() {

        clearErrors();

        let isValid = true;

        const fullName =
            document.getElementById("fullName").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const mobile =
            document.getElementById("mobile").value.trim();

        const dateOfBirth =
            document.getElementById("dateOfBirth").value;

        const gender =
            document.getElementById("gender").value;

        const accountType =
            document.getElementById("accountType").value;

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;


        if (fullName.length < 2 || fullName.length > 100) {

            showError(
                "fullName",
                t("regInvalidName", "Enter a valid full name.")
            );

            isValid = false;
        }


        if (email.length > 254 || !emailPattern.test(email)) {

            showError(
                "email",
                t("regInvalidEmail", "Enter a valid email address.")
            );

            isValid = false;
        }


        if (!/^[6-9][0-9]{9}$/.test(mobile)) {

            showError(
                "mobile",
                t(
                    "regInvalidMobile",
                    "Enter a valid 10-digit Indian mobile number."
                )
            );

            isValid = false;
        }


        const today = new Date();

        const selectedDate = dateOfBirth
            ? new Date(dateOfBirth + "T00:00:00")
            : null;

        if (
            !dateOfBirth ||
            !selectedDate ||
            Number.isNaN(selectedDate.getTime()) ||
            selectedDate >= new Date(
                today.getFullYear(),
                today.getMonth(),
                today.getDate()
            )
        ) {

            showError(
                "dateOfBirth",
                t("regInvalidDob", "Enter a valid date in the past.")
            );

            isValid = false;
        }


        if (!gender) {

            showError(
                "gender",
                t("regInvalidGender", "Please select your gender.")
            );

            isValid = false;
        }


        if (!["elder", "individual", "caregiver"].includes(accountType)) {

            showError(
                "accountType",
                t("regInvalidAccount", "Please select an account type.")
            );

            isValid = false;
        }


        if (!passwordPattern.test(password)) {

            showError(
                "password",
                t(
                    "regInvalidPassword",
                    "Use 8–64 characters with uppercase, lowercase, a number and a special character. No spaces."
                )
            );

            isValid = false;
        }


        if (password !== confirmPassword) {

            showError(
                "confirmPassword",
                t("regPasswordMismatch", "Passwords do not match.")
            );

            isValid = false;
        }


        if (!document.getElementById("termsConsent").checked) {

            showError(
                "termsConsent",
                t(
                    "regAcceptTerms",
                    "Please accept the Terms and Privacy Policy."
                )
            );

            isValid = false;
        }


        if (!document.getElementById("notificationConsent").checked) {

            showError(
                "notificationConsent",
                t(
                    "regNotificationRequired",
                    "Notification consent is required."
                )
            );

            isValid = false;
        }

        return isValid;
    }


    // =====================================
    // 5. REGISTRATION API
    // =====================================

    registrationForm.addEventListener("submit", async event => {

        event.preventDefault();

        if (!validateForm()) {

            showMessage(
                t("regCorrect", "Please correct the highlighted fields."),
                "error"
            );

            return;
        }


        const registrationData = {

            fullName:
                document.getElementById("fullName").value.trim(),

            email:
                document.getElementById("email").value.trim().toLowerCase(),

            mobile:
                document.getElementById("mobile").value.trim(),

            dateOfBirth:
                document.getElementById("dateOfBirth").value,

            gender:
                document.getElementById("gender").value,

            accountType:
                document.getElementById("accountType").value,

            password:
                document.getElementById("password").value,

            termsConsent:
                document.getElementById("termsConsent").checked,

            notificationConsent:
                document.getElementById("notificationConsent").checked
        };


        try {

            if (submitButton) {
                submitButton.disabled = true;

                setTranslatedText(
                    submitButton,
                    t("regCreating", "Creating account...")
                );
            }

            showMessage(
                t("regPleaseWait", "Creating your Saathi account..."),
                "success"
            );


            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(registrationData)

            });


            const result = await response.json();


            if (!response.ok || !result.success) {

                throw new Error(
                    result.message ||
                    t(
                        "regFailed",
                        "Registration failed. Please check your details."
                    )
                );
            }


            // =====================================
            // 6. SAVE REGISTERED USER DETAILS
            // =====================================

            if (!result.userId) {

                throw new Error(
                    t(
                        "regServerError",
                        "Account was created, but the server did not return a user ID. Please contact support."
                    )
                );
            }


            const registeredUser = {

                saathiUserId: String(result.userId),

                saathiUserName:
                    result.fullName || registrationData.fullName,

                saathiUserEmail:
                    result.email || registrationData.email,

                saathiAccountType:
                    result.accountType || registrationData.accountType,

                saathiSetupCompleted: "false"

            };


            Object.entries(registeredUser).forEach(([key, value]) => {

                localStorage.setItem(key, value);
                sessionStorage.setItem(key, value);

            });


            localStorage.setItem(
                "saathiLastActivity",
                String(Date.now())
            );


            showMessage(
                t(
                    "regSuccess",
                    "Your Saathi account has been created successfully! Opening Personal Setup..."
                ),
                "success"
            );


            registrationForm.reset();


            setTimeout(() => {

                const accountType =
                    registeredUser.saathiAccountType;

                if (accountType === "caregiver") {

                    window.location.href = "caregiver-setup.html";

                } else {

                    window.location.href = "personal-setup.html";

                }

            }, 1000);


        } catch (error) {

            console.error("Registration error:", error);

            showMessage(
                error.message ||
                t(
                    "regFailed",
                    "Unable to connect to Saathi server. Please try again."
                ),
                "error"
            );

        } finally {

            if (submitButton) {
                submitButton.disabled = false;

                setTranslatedText(
                    submitButton,
                    t("regSubmit", "Create Account")
                );
            }

        }

    });


    // =====================================
    // 7. CLEAR ERRORS WHEN EDITING
    // =====================================

    fields.forEach(fieldId => {

        const field =
            document.getElementById(fieldId);

        if (!field) return;

        const clearFieldError = () => {

            const errorElement =
                document.getElementById(fieldId + "Error");

            if (errorElement) {
                errorElement.textContent = "";
            }

            field.removeAttribute("aria-invalid");
        };

        field.addEventListener("input", clearFieldError);
        field.addEventListener("change", clearFieldError);

    });


    console.log(
        "Saathi registration loaded in language:",
        currentLanguage
    );

});
