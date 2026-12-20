
document.addEventListener("DOMContentLoaded", () => {

    const scamContent = document.getElementById("scamContent");
    const checkButton = document.getElementById("checkScamButton");
    const characterCount = document.getElementById("characterCount");
    const errorMessage = document.getElementById("errorMessage");

    const resultSection = document.getElementById("resultSection");
    const riskBadge = document.getElementById("riskBadge");
    const resultTitle = document.getElementById("resultTitle");
    const analysisContent = document.getElementById("analysisContent");

    // Spring Boot backend address.
    const API_URL =
        "http://localhost:8080/api/scam-assistant/check";

    // Supported assistant languages.
    const languageNames = {
        "en-IN": "English",
        "hi-IN": "Hindi",
        "mr-IN": "Marathi",
        "bn-IN": "Bengali",
        "ta-IN": "Tamil",
        "te-IN": "Telugu",
        "gu-IN": "Gujarati",
        "kn-IN": "Kannada",
        "ml-IN": "Malayalam",
        "pa-IN": "Punjabi",
        "or-IN": "Odia"
    };

    // Get the language saved during registration.
    function getAssistantLanguage() {

        const savedLanguage =
            localStorage.getItem("assistantLanguage") || "en-IN";

        return languageNames[savedLanguage] || savedLanguage;
    }

    // Character counter.
    scamContent.addEventListener("input", () => {

        characterCount.textContent =
            `${scamContent.value.length} / 5000`;

    });

    // Extract the risk level from Saathi's assessment.
    function getRiskLevel(analysis) {

        const match = analysis.match(
            /RISK\s*:\s*(HIGH|MEDIUM|LOW|UNCERTAIN)/i
        );

        return match ? match[1].toUpperCase() : "UNCERTAIN";
    }

    // Display the result safely.
    function displayResult(analysis) {

        const risk = getRiskLevel(analysis);

        riskBadge.textContent = risk;
        riskBadge.className = "risk-badge " + risk.toLowerCase();

        const titles = {
            HIGH: "Please be very careful.",
            MEDIUM: "Proceed with caution.",
            LOW: "No obvious warning signs found.",
            UNCERTAIN: "Let's be cautious."
        };

        resultTitle.textContent = titles[risk];

        // Use textContent to prevent untrusted HTML from executing.
        analysisContent.textContent = analysis;

        resultSection.hidden = false;

        requestAnimationFrame(() => {
    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
    }

    // Analyse suspicious content.
    async function checkScam() {

        const content = scamContent.value.trim();

        errorMessage.textContent = "";

        if (!content) {
            errorMessage.textContent =
                "Please paste a message or describe the suspicious situation.";
            scamContent.focus();
            return;
        }

        if (content.length > 5000) {
            errorMessage.textContent =
                "Your message is too long. Please keep it within 5000 characters.";
            return;
        }

        checkButton.disabled = true;

        const buttonText = checkButton.querySelector("span");

        if (buttonText) {
            buttonText.textContent = "Saathi is checking...";
        }

        resultSection.hidden = true;

        try {

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    content: content,
                    language: getAssistantLanguage()
                })

            });

            const data = await response.json();

            if (!response.ok || !data.success) {

                throw new Error(
                    data.analysis ||
                    data.message ||
                    "Saathi could not complete the analysis."
                );

            }

            if (!data.analysis) {
                throw new Error("Saathi returned an empty assessment.");
            }

            displayResult(data.analysis);

        } catch (error) {

            console.error("Scam Assistant error:", error);

            errorMessage.textContent =
                error.message.includes("Failed to fetch")
                    ? "Could not connect to Saathi. Please make sure Spring Boot is running on port 8080."
                    : error.message;

        } finally {

            checkButton.disabled = false;

            if (buttonText) {
                buttonText.textContent = "Check with Saathi";
            }

        }
    }

    // Check button.
    checkButton.addEventListener("click", checkScam);

    // Allow Ctrl + Enter to submit.
    scamContent.addEventListener("keydown", (event) => {

        if (event.ctrlKey && event.key === "Enter") {
            checkScam();
        }

    });

});
