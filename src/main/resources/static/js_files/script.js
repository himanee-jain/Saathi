
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. LANGUAGE SELECTION
    // =====================================

    const languageSelect = document.getElementById("languageSelect");

    const savedLanguage =
        localStorage.getItem("saathiUILanguage") || "en";

    if (languageSelect) {

        // Restore saved language
        languageSelect.value = savedLanguage;

        // Apply saved language
        window.applySaathiLanguage(savedLanguage);

        // Apply newly selected language
        languageSelect.addEventListener("change", () => {

            const selectedLanguage = languageSelect.value;

            localStorage.setItem(
                "saathiUILanguage",
                selectedLanguage
            );

            window.applySaathiLanguage(selectedLanguage);

        });

    } else {

        window.applySaathiLanguage(savedLanguage);

    }


    // =====================================
    // 2. SMOOTH NAVIGATION
    // =====================================

    document.querySelectorAll('nav a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 3. GET STARTED BUTTON
    // =====================================

    const getStartedBtn = document.getElementById("getStartedBtn");

    if (getStartedBtn) {

        getStartedBtn.addEventListener("click", event => {

            event.preventDefault();

            const isLoggedIn =
                localStorage.getItem("saathiLoggedIn") === "true";

            if (isLoggedIn) {

                window.location.href =
                    "../html_files/dashboard.html";

            } else {

                window.location.href =
                    "../html_files/registration.html";

            }

        });

    }


    // =====================================
    // 4. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        navMenu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }


    // =====================================
    // 5. FOOTER YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    console.log("Saathi homepage loaded successfully.");

});
