
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. USER SESSION — 7-DAY INACTIVITY
    // ==========================================

    const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

    const AUTH_KEYS = [
        "saathiUserId",
        "saathiUserName",
        "saathiUserEmail",
        "saathiAccountType",
        "saathiSetupCompleted"
    ];

    if (!localStorage.getItem("saathiUserId") &&
        sessionStorage.getItem("saathiUserId")) {

        AUTH_KEYS.forEach(key => {
            const value = sessionStorage.getItem(key);
            if (value !== null) localStorage.setItem(key, value);
        });

        localStorage.setItem("saathiLastActivity", String(Date.now()));
    }

    function clearLoginSession() {
        AUTH_KEYS.forEach(key => {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        });

        localStorage.removeItem("saathiLastActivity");
    }

    function isSessionExpired() {
        const lastActivity = Number(
            localStorage.getItem("saathiLastActivity")
        );

        return !lastActivity ||
            Date.now() - lastActivity > SESSION_DURATION;
    }

    function expireSession() {
        clearLoginSession();
        alert("Your Saathi session has expired due to inactivity. Please log in again.");
        window.location.href = "login.html";
    }

    const userId = localStorage.getItem("saathiUserId");
    const userName = localStorage.getItem("saathiUserName") || "Friend";

    if (!userId) {
        window.location.href = "login.html";
        return;
    }

    if (isSessionExpired()) {
        expireSession();
        return;
    }

    localStorage.setItem("saathiLastActivity", String(Date.now()));

    let lastActivityUpdate = Date.now();

    function updateUserActivity() {
        if (isSessionExpired()) {
            expireSession();
            return;
        }

        const now = Date.now();

        if (now - lastActivityUpdate >= 60000) {
            localStorage.setItem("saathiLastActivity", String(now));
            lastActivityUpdate = now;
        }
    }

    ["pointerdown", "keydown", "touchstart", "scroll"].forEach(eventName => {
        document.addEventListener(eventName, updateUserActivity, {
            passive: true
        });
    });

    setInterval(() => {
        if (isSessionExpired()) expireSession();
    }, 60000);


    // ==========================================
    // 2. COMMON HTML ELEMENTS
    // ==========================================

    const greetingHeading = document.getElementById("greetingHeading");
    const dailyGreeting = document.getElementById("dailyGreeting");
    const currentDate = document.getElementById("currentDate");
    const profileInitial = document.getElementById("profileInitial");


    // ==========================================
    // 3. TIME-BASED GREETING
    // ==========================================

    function updateGreeting() {
        const now = new Date();
        const hour = now.getHours();

        let greeting = "";
        let message = "";

        if (hour >= 5 && hour < 12) {
            greeting = "Good Morning";
            message = "A new day brings new little possibilities.";
        } else if (hour >= 12 && hour < 17) {
            greeting = "Good Afternoon";
            message = "Take a little pause and enjoy the moments around you.";
        } else if (hour >= 17 && hour < 21) {
            greeting = "Good Evening";
            message = "You've made it through another day. Take a moment for yourself.";
        } else {
            greeting = "Winding down";
            message = "Let the day rest. Tomorrow brings another beautiful beginning.";
        }

        if (greetingHeading) {
            greetingHeading.replaceChildren(
                document.createTextNode(`${greeting}, `)
            );

            const nameSpan = document.createElement("span");
            nameSpan.className = "user-name";
            nameSpan.textContent = userName;

            greetingHeading.append(
                nameSpan,
                document.createTextNode("!")
            );
        }

        if (dailyGreeting) dailyGreeting.textContent = message;

        if (currentDate) {
            currentDate.textContent = now.toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });
        }

        if (profileInitial) {
            profileInitial.textContent =
                userName.trim().charAt(0).toUpperCase();
        }
    }

    updateGreeting();
    setInterval(updateGreeting, 60000);


    // ==========================================
    // 4. DAILY THOUGHTS
    // ==========================================

    const thoughts = [
        "You don't have to hurry through life. Beautiful things take their own time.",
        "A little kindness, a little laughter and a little rest can make a lovely day.",
        "Every day gives us another chance to discover something wonderful.",
        "The smallest moments often become our happiest memories.",
        "Take life one step at a time. You are doing just fine.",
        "A warm cup of tea and a peaceful moment can be enough for today.",
        "There is always something beautiful waiting to be noticed."
    ];

    const thoughtElement = document.getElementById("dailyThought");

    const dayNumber = Math.floor(
        new Date().setHours(0, 0, 0, 0) / 86400000
    );

    if (thoughtElement) {
        thoughtElement.textContent =
            thoughts[dayNumber % thoughts.length];
    }


    // ==========================================
    // 5. MEAL IDEAS
    // ==========================================

    const mealIdeas = [
        "Try a warm bowl of vegetable khichdi with a little curd.",
        "A simple vegetable poha with peanuts can make a lovely breakfast.",
        "Enjoy soft roti with seasonal vegetables and dal.",
        "A comforting bowl of vegetable dalia is a nice everyday option.",
        "Try idli with sambar for a light and tasty meal.",
        "A bowl of homemade vegetable pulao can brighten your lunch.",
        "Enjoy warm vegetable soup with a simple homemade sandwich."
    ];

    const mealSuggestion = document.getElementById("mealSuggestion");
    const mealRefreshButton = document.getElementById("mealRefreshButton");

    let currentMealIndex = new Date().getDate() % mealIdeas.length;

    function showMealIdea() {
        if (mealSuggestion) {
            mealSuggestion.textContent = mealIdeas[currentMealIndex];
        }
    }

    if (mealRefreshButton) {
        mealRefreshButton.addEventListener("click", () => {
            currentMealIndex =
                (currentMealIndex + 1) % mealIdeas.length;
            showMealIdea();
        });
    }

    showMealIdea();


    // ==========================================
    // 6. CLOTHING SUGGESTION
    // ==========================================

    const clothingSuggestion =
        document.getElementById("clothingSuggestion");

    const weatherStatus =
        document.getElementById("weatherStatus");

    const month = new Date().getMonth();

    if ([10, 11, 0, 1].includes(month)) {
        if (clothingSuggestion) {
            clothingSuggestion.textContent =
                "A comfortable full-sleeved outfit or a light layer can be a lovely choice.";
        }

        if (weatherStatus) {
            weatherStatus.textContent =
                "Seasonal suggestion · Check local weather before heading out.";
        }
    } else if ([2, 3, 4, 5].includes(month)) {
        if (clothingSuggestion) {
            clothingSuggestion.textContent =
                "Lightweight, breathable cotton clothes can help you stay comfortable.";
        }

        if (weatherStatus) {
            weatherStatus.textContent =
                "Seasonal suggestion · Stay comfortable and hydrated.";
        }
    } else {
        if (clothingSuggestion) {
            clothingSuggestion.textContent =
                "Choose comfortable clothes and keep an umbrella or light rain layer handy.";
        }

        if (weatherStatus) {
            weatherStatus.textContent =
                "Seasonal suggestion · Check local weather before heading out.";
        }
    }


    // ==========================================
    // 7. MOBILE SIDEBAR
    // ==========================================

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const sidebarOverlay = document.getElementById("sidebarOverlay");
    const sidebarClose = document.getElementById("sidebarClose");

    function openSidebar() {
        if (!sidebar || !sidebarOverlay) return;

        sidebar.classList.add("open");
        sidebarOverlay.classList.add("active");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "true");
        }
    }

    function closeSidebar() {
        if (!sidebar || !sidebarOverlay) return;

        sidebar.classList.remove("open");
        sidebarOverlay.classList.remove("active");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            if (sidebar && sidebar.classList.contains("open")) {
                closeSidebar();
            } else {
                openSidebar();
            }
        });
    }

    if (sidebarClose) {
        sidebarClose.addEventListener("click", closeSidebar);
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener("click", closeSidebar);
    }

    document.querySelectorAll(".navigation .nav-link").forEach(link => {
        link.addEventListener("click", closeSidebar);
    });


    // ==========================================
    // 8. LOGOUT
    // ==========================================

    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {
        logoutButton.addEventListener("click", () => {
            const confirmLogout = confirm(
                "Are you sure you want to log out of Saathi?"
            );

            if (!confirmLogout) return;

            clearLoginSession();
            window.location.href = "index.html";
        });
    }


    // ==========================================
    // 9. SAFE HTML TEXT
    // ==========================================

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }


    // ==========================================
    // 10. APPOINTMENT ELEMENTS AND API
    // ==========================================

    const APPOINTMENT_API_URL =
        "http://localhost:8080/api/appointments";

    const appointmentModal =
        document.getElementById("appointmentModal");

    const addAppointmentButton =
        document.getElementById("addAppointmentButton");

    const closeAppointmentModal =
        document.getElementById("closeAppointmentModal");

    const appointmentForm =
        document.getElementById("appointmentForm");

    const appointmentList =
        document.getElementById("appointmentList");

    const appointmentId =
        document.getElementById("appointmentId");

    const appointmentTitle =
        document.getElementById("appointmentTitle");

    const appointmentDate =
        document.getElementById("appointmentDate");

    const appointmentTime =
        document.getElementById("appointmentTime");

    const appointmentLocation =
        document.getElementById("appointmentLocation");

    const appointmentReminder =
        document.getElementById("appointmentReminder");

    const appointmentNotes =
        document.getElementById("appointmentNotes");

    const appointmentModalTitle =
        document.getElementById("appointmentModalTitle");

    const appointmentFormMessage =
        document.getElementById("appointmentFormMessage");

    let appointments = [];
    let appointmentFetchInProgress = false;

    function getLocalDateString() {
        const today = new Date();

        return new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];
    }

    function getAppointmentDateTime(appointment) {
        return new Date(
            `${appointment.appointmentDate}T${appointment.appointmentTime}`
        );
    }

    function getAppointmentId(appointment) {
        return String(appointment.appointmentId);
    }


    // ==========================================
    // 11. LOAD APPOINTMENTS FROM MYSQL
    // ==========================================

    async function loadAppointments() {
        if (!userId || !appointmentList || appointmentFetchInProgress) {
            return;
        }

        appointmentFetchInProgress = true;

        appointmentList.innerHTML = `
            <div class="empty-appointment">
                <p>Loading your appointments...</p>
            </div>
        `;

        try {
            const response = await fetch(
                `${APPOINTMENT_API_URL}/user/${encodeURIComponent(userId)}`
            );

            if (!response.ok) {
                throw new Error("Could not load appointments.");
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error("Invalid appointment response.");
            }

            appointments = data;

            renderAppointments();

        } catch (error) {
            console.error("Appointment loading error:", error);

            appointmentList.innerHTML = `
                <div class="empty-appointment">
                    <p>Unable to load appointments.</p>
                    <small>Please check your connection and refresh the page.</small>
                </div>
            `;

        } finally {
            appointmentFetchInProgress = false;
        }
    }


    // ==========================================
    // 12. APPOINTMENT MODAL
    // ==========================================

    function openAppointmentForm(appointment = null) {
        if (!appointmentForm || !appointmentModal) return;

        appointmentForm.reset();

        if (appointmentFormMessage) {
            appointmentFormMessage.textContent = "";
        }

        appointmentDate.min = getLocalDateString();

        if (appointment) {
            appointmentModalTitle.textContent = "Edit appointment";

            appointmentId.value = appointment.appointmentId;
            appointmentTitle.value = appointment.title || "";
            appointmentDate.value = appointment.appointmentDate || "";
            appointmentTime.value =
                (appointment.appointmentTime || "").slice(0, 5);

            appointmentLocation.value = appointment.location || "";

            appointmentReminder.value = String(
                appointment.reminderMinutesBefore ?? 15
            );

            appointmentNotes.value = appointment.description || "";

        } else {
            appointmentModalTitle.textContent = "Add an appointment";

            appointmentId.value = "";
            appointmentDate.value = getLocalDateString();
        }

        // CSS uses .active to display the modal.
        appointmentModal.classList.add("show", "active");
        appointmentModal.setAttribute("aria-hidden", "false");
    }


    function closeAppointmentForm() {
        if (!appointmentModal) return;

        appointmentModal.classList.remove("show", "active");
        appointmentModal.setAttribute("aria-hidden", "true");

        if (appointmentForm) appointmentForm.reset();

        if (appointmentFormMessage) {
            appointmentFormMessage.textContent = "";
        }
    }


    if (addAppointmentButton) {
        addAppointmentButton.addEventListener("click", () => {
            openAppointmentForm();
        });
    }

    if (closeAppointmentModal) {
        closeAppointmentModal.addEventListener(
            "click",
            closeAppointmentForm
        );
    }

    if (appointmentModal) {
        appointmentModal.addEventListener("click", event => {
            if (event.target === appointmentModal) {
                closeAppointmentForm();
            }
        });
    }


    // ==========================================
    // 13. ADD AND UPDATE APPOINTMENTS IN MYSQL
    // ==========================================

    if (appointmentForm) {
        appointmentForm.addEventListener("submit", async event => {
            event.preventDefault();

            const title = appointmentTitle.value.trim();
            const date = appointmentDate.value;
            const time = appointmentTime.value;
            const location = appointmentLocation.value.trim();
            const description = appointmentNotes.value.trim();

            if (!title || !date || !time) {
                appointmentFormMessage.textContent =
                    "Please fill in the appointment title, date and time.";
                return;
            }

            const selectedDateTime = new Date(`${date}T${time}`);

            if (
                Number.isNaN(selectedDateTime.getTime()) ||
                selectedDateTime <= new Date()
            ) {
                appointmentFormMessage.textContent =
                    "Please choose a future date and time.";
                return;
            }

            const existingId = appointmentId.value;

            const reminderMinutes = Number(
                appointmentReminder.value
            );

            if (
                !Number.isInteger(reminderMinutes) ||
                reminderMinutes < 0 ||
                reminderMinutes > 1440
            ) {
                appointmentFormMessage.textContent =
                    "Please select a valid reminder time.";
                return;
            }

            const requestData = {
                userId: Number(userId),
                title: title,
                description: description,
                location: location,
                appointmentDate: date,
                appointmentTime: time,
                reminderMinutesBefore: reminderMinutes,
                reminderEnabled: true
            };

            const submitButton =
                appointmentForm.querySelector('[type="submit"]');

            try {
                if (submitButton) {
                    submitButton.disabled = true;
                    submitButton.textContent = "Saving...";
                }

                const response = await fetch(
                    existingId
                        ? `${APPOINTMENT_API_URL}/update/${encodeURIComponent(existingId)}`
                        : `${APPOINTMENT_API_URL}/add`,
                    {
                        method: existingId ? "PUT" : "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(requestData)
                    }
                );

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(
                        errorText || "Could not save appointment."
                    );
                }

                const result = await response.json();

                if (result.success === false) {
                    throw new Error(
                        result.message || "Could not save appointment."
                    );
                }

                await loadAppointments();

                closeAppointmentForm();

                requestBrowserNotificationPermission();

            } catch (error) {
                console.error("Appointment save error:", error);

                if (appointmentFormMessage) {
                    appointmentFormMessage.textContent =
                        error.message || "Unable to save appointment.";
                }

            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Save appointment";
                }
            }
        });
    }


    // ==========================================
    // 14. DISPLAY APPOINTMENTS
    // ==========================================

    function renderAppointments() {
        if (!appointmentList) return;

        const now = new Date();

        // Show upcoming appointments only.
        // Do NOT delete past appointments from MySQL.
        const upcomingAppointments = appointments
            .filter(appointment => {
                if (appointment.completed) return false;

                const dateTime = getAppointmentDateTime(appointment);

                return !Number.isNaN(dateTime.getTime()) &&
                    dateTime > now;
            })
            .sort((a, b) => {
                return getAppointmentDateTime(a) -
                    getAppointmentDateTime(b);
            });

        if (upcomingAppointments.length === 0) {
            appointmentList.innerHTML = `
                <div class="empty-appointment">
                    <span class="empty-icon">＋</span>
                    <p>No upcoming appointments.</p>
                    <small>Add an important plan to remember it.</small>
                </div>
            `;
            return;
        }

        appointmentList.innerHTML = upcomingAppointments
            .slice(0, 4)
            .map(appointment => {
                const date = getAppointmentDateTime(appointment);

                const readableDate = date.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short"
                });

                const readableTime = date.toLocaleTimeString("en-IN", {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true
                });

                const id = getAppointmentId(appointment);

                return `
                    <div class="appointment-item"
                         data-appointment-id="${escapeHTML(id)}">

                        <div class="appointment-date-box">
                            <strong>${date.getDate()}</strong>
                            <span>${date.toLocaleDateString("en-IN", {
                                month: "short"
                            })}</span>
                        </div>

                        <div class="appointment-details">
                            <strong>${escapeHTML(appointment.title)}</strong>
                            <small>${readableDate} · ${readableTime}</small>

                            ${
                                appointment.location
                                ? `<small>${escapeHTML(appointment.location)}</small>`
                                : ""
                            }
                        </div>

                        <div class="appointment-actions">
                            <button type="button"
                                class="edit-appointment"
                                data-id="${escapeHTML(id)}">
                                Edit
                            </button>

                            <button type="button"
                                class="delete-appointment"
                                data-id="${escapeHTML(id)}">
                                Delete
                            </button>
                        </div>
                    </div>
                `;
            }).join("");
    }


    // ==========================================
    // 15. EDIT AND DELETE APPOINTMENTS
    // ==========================================

    if (appointmentList) {
        appointmentList.addEventListener("click", async event => {
            const editButton =
                event.target.closest(".edit-appointment");

            const deleteButton =
                event.target.closest(".delete-appointment");

            if (editButton) {
                const appointment = appointments.find(item =>
                    getAppointmentId(item) === String(editButton.dataset.id)
                );

                if (appointment) {
                    openAppointmentForm(appointment);
                }

                return;
            }

            if (deleteButton) {
                const id = deleteButton.dataset.id;

                if (!confirm("Delete this appointment?")) return;

                try {
                    deleteButton.disabled = true;

                    const response = await fetch(
                        `${APPOINTMENT_API_URL}/delete/${encodeURIComponent(id)}/${encodeURIComponent(userId)}`,
                        {
                            method: "DELETE"
                        }
                    );

                    if (!response.ok) {
                        const errorText = await response.text();
                        throw new Error(
                            errorText || "Could not delete appointment."
                        );
                    }

                    appointments = appointments.filter(item =>
                        getAppointmentId(item) !== String(id)
                    );

                    renderAppointments();

                } catch (error) {
                    console.error("Appointment delete error:", error);

                    alert(error.message || "Unable to delete appointment.");

                    deleteButton.disabled = false;
                }
            }
        });
    }


    // ==========================================
    // 16. CUSTOM REMINDER ELEMENTS
    // ==========================================

    const reminderModal =
        document.getElementById("reminderModal");

    const reminderForm =
        document.getElementById("reminderForm");

    const reminderList =
        document.getElementById("reminderList");

    const addReminderButton =
        document.getElementById("addReminderButton");

    const closeReminderModal =
        document.getElementById("closeReminderModal");

    const reminderId =
        document.getElementById("reminderId");

    const reminderTitle =
        document.getElementById("reminderTitle");

    const reminderDate =
        document.getElementById("reminderDate");

    const reminderTime =
        document.getElementById("reminderTime");

    const reminderNotes =
        document.getElementById("reminderNotes");

    const reminderFormMessage =
        document.getElementById("reminderFormMessage");

    const saveReminderButton =
        document.getElementById("saveReminderButton");

    const REMINDER_API_URL =
        "http://localhost:8080/api/reminders/schedules";

    let reminders = [];


    // ==========================================
    // 17. LOAD AND DISPLAY BACKEND REMINDERS
    // ==========================================

    async function loadReminders() {
        if (!userId || !reminderList) return;

        try {
            const response = await fetch(
                `${REMINDER_API_URL}/${encodeURIComponent(userId)}`
            );

            if (!response.ok) {
                throw new Error("Could not load reminders.");
            }

            const data = await response.json();

            if (!Array.isArray(data)) {
                throw new Error("Invalid reminder response.");
            }

            reminders = data
                .filter(item =>
                    (item.category || "").toUpperCase() === "CUSTOM"
                )
                .map(item => ({
                    id: String(item.id),
                    title: item.title || "",
                    date: item.reminderDate || "",
                    time: (item.reminderTime || "").slice(0, 5),
                    notes: item.notes || "",
                    enabled: item.enabled
                }));

            renderReminders();

        } catch (error) {
            console.error("Reminder loading error:", error);

            reminderList.innerHTML = `
                <div class="empty-reminder">
                    <p>Unable to load reminders.</p>
                    <small>Please refresh the page and try again.</small>
                </div>
            `;
        }
    }


    function renderReminders() {
        if (!reminderList) return;

        const activeReminders = reminders
            .filter(reminder => reminder.enabled !== false)
            .sort((a, b) => {
                return new Date(`${a.date}T${a.time}`) -
                    new Date(`${b.date}T${b.time}`);
            });

        if (activeReminders.length === 0) {
            reminderList.innerHTML = `
                <div class="empty-reminder">
                    <p>No personal reminders yet.</p>
                    <small>Add something you'd like Saathi to remind you about.</small>
                </div>
            `;
            return;
        }

        reminderList.innerHTML = activeReminders.map(reminder => {
            if (!reminder.date || !reminder.time) return "";

            const date = new Date(`${reminder.date}T${reminder.time}`);

            const readableDate = date.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
            });

            const readableTime = date.toLocaleTimeString("en-IN", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true
            });

            return `
                <div class="reminder-item"
                     data-reminder-id="${escapeHTML(reminder.id)}">

                    <span class="reminder-dot"></span>

                    <div class="reminder-details">
                        <strong>${escapeHTML(reminder.title)}</strong>

                        <small>${readableDate} · ${readableTime}</small>

                        ${
                            reminder.notes
                            ? `<small>${escapeHTML(reminder.notes)}</small>`
                            : ""
                        }

                        <div class="reminder-actions">
                            <button type="button"
                                class="edit-reminder"
                                data-id="${escapeHTML(reminder.id)}">
                                Edit
                            </button>

                            <button type="button"
                                class="delete-reminder"
                                data-id="${escapeHTML(reminder.id)}">
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }


    // ==========================================
    // 18. OPEN AND CLOSE REMINDER MODAL
    // ==========================================

    function openReminderForm(reminder = null) {
        if (!reminderModal || !reminderForm) return;

        reminderForm.reset();

        if (reminderFormMessage) {
            reminderFormMessage.textContent = "";
        }

        if (reminder) {
            reminderId.value = reminder.id;
            reminderTitle.value = reminder.title;
            reminderDate.value = reminder.date;
            reminderTime.value = reminder.time;
            reminderNotes.value = reminder.notes || "";

            reminderDate.min = reminder.date;

            if (saveReminderButton) {
                saveReminderButton.textContent = "Update reminder";
            }

        } else {
            reminderId.value = "";

            const localToday = getLocalDateString();

            reminderDate.min = localToday;
            reminderDate.value = localToday;

            if (saveReminderButton) {
                saveReminderButton.textContent = "Save reminder";
            }
        }

        reminderModal.classList.add("show", "active");
        reminderModal.setAttribute("aria-hidden", "false");
    }


    function closeReminderForm() {
        if (!reminderModal) return;

        reminderModal.classList.remove("show", "active");
        reminderModal.setAttribute("aria-hidden", "true");

        if (reminderForm) reminderForm.reset();

        if (reminderFormMessage) {
            reminderFormMessage.textContent = "";
        }
    }


    if (addReminderButton) {
        addReminderButton.addEventListener("click", () => {
            openReminderForm();
        });
    }

    if (closeReminderModal) {
        closeReminderModal.addEventListener(
            "click",
            closeReminderForm
        );
    }

    if (reminderModal) {
        reminderModal.addEventListener("click", event => {
            if (event.target === reminderModal) {
                closeReminderForm();
            }
        });
    }


    // ==========================================
    // 19. ADD AND UPDATE REMINDERS IN MYSQL
    // ==========================================

    if (reminderForm) {
        reminderForm.addEventListener("submit", async event => {
            event.preventDefault();

            const title = reminderTitle.value.trim();
            const date = reminderDate.value;
            const time = reminderTime.value;
            const notes = reminderNotes.value.trim();

            if (!title || !date || !time) {
                reminderFormMessage.textContent =
                    "Please enter a reminder title, date and time.";
                return;
            }

            const reminderDateTime = new Date(`${date}T${time}`);

            if (
                Number.isNaN(reminderDateTime.getTime()) ||
                reminderDateTime <= new Date()
            ) {
                reminderFormMessage.textContent =
                    "Please choose a future date and time.";
                return;
            }

            const existingId = reminderId.value;

            const requestData = {
                userId: Number(userId),
                category: "CUSTOM",
                title: title,
                reminderDate: date,
                reminderTime: time,
                notes: notes,
                enabled: true
            };

            try {
                if (saveReminderButton) {
                    saveReminderButton.disabled = true;
                    saveReminderButton.textContent = "Saving...";
                }

                const response = await fetch(
                    existingId
                        ? `${REMINDER_API_URL}/${encodeURIComponent(existingId)}`
                        : REMINDER_API_URL,
                    {
                        method: existingId ? "PUT" : "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify(requestData)
                    }
                );

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(
                        errorText || "Could not save reminder."
                    );
                }

                await response.json();

                await loadReminders();

                closeReminderForm();

                requestBrowserNotificationPermission();

            } catch (error) {
                console.error("Reminder save error:", error);

                reminderFormMessage.textContent =
                    error.message || "Unable to save reminder.";

            } finally {
                if (saveReminderButton) {
                    saveReminderButton.disabled = false;
                    saveReminderButton.textContent =
                        existingId ? "Update reminder" : "Save reminder";
                }
            }
        });
    }


    // ==========================================
    // 20. EDIT AND DELETE BACKEND REMINDERS
    // ==========================================

    if (reminderList) {
        reminderList.addEventListener("click", async event => {

            const editButton = event.target.closest(".edit-reminder");

            if (editButton) {
                const reminder = reminders.find(item =>
                    String(item.id) === String(editButton.dataset.id)
                );

                if (reminder) openReminderForm(reminder);

                return;
            }

            const deleteButton = event.target.closest(".delete-reminder");

            if (deleteButton) {
                const id = deleteButton.dataset.id;

                if (!confirm("Are you sure you want to delete this reminder?")) {
                    return;
                }

                try {
                    deleteButton.disabled = true;

                    const response = await fetch(
                        `${REMINDER_API_URL}/${encodeURIComponent(id)}/${encodeURIComponent(userId)}`,
                        { method: "DELETE" }
                    );

                    if (!response.ok) {
                        const errorText = await response.text();
                        throw new Error(
                            errorText || "Could not delete reminder."
                        );
                    }

                    await loadReminders();

                } catch (error) {
                    console.error("Reminder delete error:", error);

                    alert(error.message || "Unable to delete reminder.");

                    deleteButton.disabled = false;
                }
            }
        });
    }


    // ==========================================
    // 21. BROWSER NOTIFICATION PERMISSION
    // ==========================================

    async function requestBrowserNotificationPermission() {
        if (!("Notification" in window)) return;

        if (Notification.permission === "default") {
            try {
                await Notification.requestPermission();
            } catch (error) {
                console.log("Notification permission unavailable.");
            }
        }
    }


    // ==========================================
    // 22. APPOINTMENT NOTIFICATIONS
    // ==========================================

    let notifiedAppointments = new Set();

    function checkAppointmentReminders() {
        const now = new Date();

        appointments.forEach(appointment => {
            if (
                appointment.completed ||
                appointment.reminderEnabled === false
            ) {
                return;
            }

            const appointmentDateTime =
                getAppointmentDateTime(appointment);

            if (Number.isNaN(appointmentDateTime.getTime())) return;

            const reminderMinutes =
                Number(appointment.reminderMinutesBefore ?? 15);

            const reminderTime =
                appointmentDateTime.getTime() -
                reminderMinutes * 60 * 1000;

            const difference = reminderTime - now.getTime();

            const id = getAppointmentId(appointment);

            if (
                difference <= 0 &&
                difference > -60000 &&
                !notifiedAppointments.has(id)
            ) {
                notifiedAppointments.add(id);

                const message =
                    `Reminder: ${appointment.title} is coming up.`;

                if (
                    "Notification" in window &&
                    Notification.permission === "granted"
                ) {
                    new Notification("Saathi Appointment Reminder", {
                        body: message
                    });
                } else {
                    console.log(message);
                }
            }
        });
    }


    // ==========================================
    // 23. CUSTOM REMINDER NOTIFICATIONS
    // ==========================================

    // Custom reminders are handled by the backend scheduler.
    // Do not create separate browser notifications here.


    // ==========================================
    // 24. BACKEND SCHEDULED REMINDERS + VOICE
    // ==========================================

    const scheduledRemindersAPI =
        "http://localhost:8080/api/reminders";

    const announcedStorageKey =
        `saathiAnnouncedReminderEvents_${userId}`;

    let announcedReminderIds = new Set();

    try {
        const savedIds = JSON.parse(
            localStorage.getItem(announcedStorageKey) || "[]"
        );

        if (Array.isArray(savedIds)) {
            announcedReminderIds = new Set(savedIds.map(String));
        }
    } catch (error) {
        announcedReminderIds = new Set();
    }

    let pendingScheduledReminders = [];
    let dashboardVoiceUnlocked = false;
    let reminderFetchInProgress = false;

    const REMINDER_FRESHNESS_MS = 2 * 60 * 1000;

    function saveAnnouncedReminderIds() {
        const ids = Array.from(announcedReminderIds).slice(-200);

        announcedReminderIds = new Set(ids);

        localStorage.setItem(
            announcedStorageKey,
            JSON.stringify(ids)
        );
    }

    function unlockDashboardVoice() {
        dashboardVoiceUnlocked = true;
        announcePendingScheduledReminders();
    }

    document.addEventListener(
        "pointerdown",
        unlockDashboardVoice,
        { once: true }
    );

    document.addEventListener(
        "keydown",
        unlockDashboardVoice,
        { once: true }
    );

    function getDashboardVoice() {
        if (!("speechSynthesis" in window)) return null;

        const preference =
            localStorage.getItem("saathiVoicePreference") ||
            "en-IN-female";

        const voices = window.speechSynthesis.getVoices();

        if (preference === "hi-IN-female") {
            return voices.find(voice =>
                voice.lang.toLowerCase().startsWith("hi")
            ) || null;
        }

        if (preference === "en-IN-male") {
            return voices.find(voice =>
                voice.name.toLowerCase().includes("ravi")
            ) || null;
        }

        return voices.find(voice =>
            voice.name.toLowerCase().includes("heera")
        ) || null;
    }

    function speakScheduledReminder(reminder) {
        if (!("speechSynthesis" in window)) return false;
        if (window.speechSynthesis.speaking) return false;

        const preference =
            localStorage.getItem("saathiVoicePreference") ||
            "en-IN-female";

        const utterance = new SpeechSynthesisUtterance(
            `Saathi reminder. ${reminder.message || reminder.title}`
        );

        utterance.lang =
            preference === "hi-IN-female" ? "hi-IN" : "en-IN";

        utterance.rate = 0.9;
        utterance.pitch = 1;

        const voice = getDashboardVoice();

        if (voice) utterance.voice = voice;

        window.speechSynthesis.speak(utterance);

        return true;
    }

    function getReminderAge(reminder) {
        if (!reminder.createdAt) return null;

        const createdAt = new Date(reminder.createdAt).getTime();

        if (!Number.isFinite(createdAt)) return null;

        return Date.now() - createdAt;
    }

    function announcePendingScheduledReminders() {
        if (
            !dashboardVoiceUnlocked ||
            document.visibilityState !== "visible" ||
            !pendingScheduledReminders.length ||
            !("speechSynthesis" in window) ||
            window.speechSynthesis.speaking
        ) {
            return;
        }

        const reminder = pendingScheduledReminders.find(item => {
            const id = String(item.id);

            if (announcedReminderIds.has(id)) return false;

            const age = getReminderAge(item);

            return age !== null &&
                age >= -30000 &&
                age <= REMINDER_FRESHNESS_MS;
        });

        if (!reminder) return;

        if (speakScheduledReminder(reminder)) {
            announcedReminderIds.add(String(reminder.id));
            saveAnnouncedReminderIds();
        }
    }

    async function loadScheduledReminders() {
        if (reminderFetchInProgress) return;

        reminderFetchInProgress = true;

        try {
            const response = await fetch(
                `${scheduledRemindersAPI}/pending/${encodeURIComponent(userId)}`
            );

            if (!response.ok) {
                throw new Error("Could not load scheduled reminders.");
            }

            const data = await response.json();

            pendingScheduledReminders =
                Array.isArray(data) ? data : [];

            announcePendingScheduledReminders();

        } catch (error) {
            console.error("Scheduled reminder error:", error);

        } finally {
            reminderFetchInProgress = false;
        }
    }

    loadScheduledReminders();

    setInterval(loadScheduledReminders, 30000);

    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
            loadScheduledReminders();
        }
    });


    // ==========================================
    // 25. NOTIFICATION CENTRE
    // ==========================================

    const notificationButton =
        document.getElementById("notificationButton");

    const notificationPanel =
        document.getElementById("notificationPanel");

    const notificationCount =
        document.getElementById("notificationCount");

    const notificationList =
        document.getElementById("notificationList");

    const markAllNotificationsRead =
        document.getElementById("markAllNotificationsRead");

    const notificationsAPI =
        "http://localhost:8080/api/notifications";

    const caregiverAPI =
        "http://localhost:8080/api/caregiver";

    let notificationFetchInProgress = false;

    function formatNotificationDate(value) {
        if (!value) return "";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return "";

        return date.toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            hour: "numeric",
            minute: "2-digit"
        });
    }

    async function loadNotifications() {
        if (!notificationList || notificationFetchInProgress) return;

        notificationFetchInProgress = true;

        try {
            const [listResponse, countResponse] = await Promise.all([
                fetch(`${notificationsAPI}/${encodeURIComponent(userId)}`),
                fetch(`${notificationsAPI}/count/${encodeURIComponent(userId)}`)
            ]);

            if (!listResponse.ok || !countResponse.ok) {
                throw new Error("Unable to load notifications.");
            }

            const notifications = await listResponse.json();
            const countData = await countResponse.json();
            const count = Number(countData.count ?? 0);

            if (notificationCount) {
                notificationCount.textContent =
                    count > 99 ? "99+" : String(count);

                notificationCount.hidden = count <= 0;
            }

            renderNotifications(
                Array.isArray(notifications) ? notifications : []
            );

        } catch (error) {
            console.error("Notification loading error:", error);

            notificationList.textContent =
                "Unable to load notifications. Please try again.";

        } finally {
            notificationFetchInProgress = false;
        }
    }


    function renderNotifications(notifications) {
        if (!notificationList) return;

        notificationList.replaceChildren();

        if (notifications.length === 0) {
            const empty = document.createElement("div");
            empty.className = "notification-empty";
            empty.textContent = "You're all caught up! No notifications yet.";
            notificationList.append(empty);
            return;
        }

        notifications.forEach(notification => {
            const item = document.createElement("article");

            const type = (notification.type || "").toUpperCase();

            item.className = "notification-item";

            if (!notification.read) item.classList.add("unread");

            if (type === "REMINDER") {
                item.classList.add("notification-reminder");
            } else if (type === "CARE_REQUEST") {
                item.classList.add("notification-care");
            } else if (type === "CONNECTION_UPDATE") {
                item.classList.add("notification-connection");
            } else if (type === "ANNOUNCEMENT") {
                item.classList.add("notification-announcement");
            }

            const title = document.createElement("strong");
            title.textContent = notification.title || "Saathi notification";

            const message = document.createElement("p");
            message.textContent = notification.message || "";

            const date = document.createElement("small");
            date.textContent =
                formatNotificationDate(notification.createdAt);

            item.append(title, message, date);

            if (
                type === "CARE_REQUEST" &&
                notification.actionRequired &&
                !notification.read &&
                notification.relatedId
            ) {
                const actions = document.createElement("div");
                actions.className = "notification-actions";

                const approveButton = document.createElement("button");
                approveButton.type = "button";
                approveButton.className = "notification-approve";
                approveButton.textContent = "Approve";

                const rejectButton = document.createElement("button");
                rejectButton.type = "button";
                rejectButton.className = "notification-reject";
                rejectButton.textContent = "Reject";

                approveButton.addEventListener("click", () => {
                    respondToCaregiverRequest(
                        notification, true, approveButton, rejectButton
                    );
                });

                rejectButton.addEventListener("click", () => {
                    respondToCaregiverRequest(
                        notification, false, approveButton, rejectButton
                    );
                });

                actions.append(approveButton, rejectButton);
                item.append(actions);

            } else if (!notification.read) {
                const readButton = document.createElement("button");

                readButton.type = "button";
                readButton.className = "notification-read-button";
                readButton.textContent = "Mark as read";

                readButton.addEventListener("click", () => {
                    markNotificationRead(notification.id);
                });

                item.append(readButton);
            }

            notificationList.append(item);
        });
    }


    async function markNotificationRead(notificationId) {
        try {
            const response = await fetch(
                `${notificationsAPI}/read/${encodeURIComponent(notificationId)}/${encodeURIComponent(userId)}`,
                { method: "PUT" }
            );

            if (!response.ok) {
                throw new Error("Could not mark notification as read.");
            }

            await loadNotifications();

        } catch (error) {
            console.error("Mark notification read error:", error);
            alert("Could not update this notification.");
        }
    }


    async function respondToCaregiverRequest(
        notification,
        approved,
        approveButton,
        rejectButton
    ) {
        const action = approved ? "approve" : "reject";

        if (!confirm(`Are you sure you want to ${action} this caregiver request?`)) {
            return;
        }

        approveButton.disabled = true;
        rejectButton.disabled = true;

        try {
            const response = await fetch(
                `${caregiverAPI}/respond`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        requestId: notification.relatedId,
                        elderId: Number(userId),
                        approved: approved
                    })
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(
                    errorText || "Request could not be updated."
                );
            }

            await markNotificationRead(notification.id);
            await loadNotifications();

            alert(
                approved
                    ? "Caregiver request approved successfully."
                    : "Caregiver request rejected."
            );

        } catch (error) {
            console.error("Caregiver response error:", error);

            approveButton.disabled = false;
            rejectButton.disabled = false;

            alert(error.message || "Could not process the caregiver request.");
        }
    }


    if (notificationButton && notificationPanel) {
        notificationButton.addEventListener("click", () => {
            const isHidden = notificationPanel.hidden;

            notificationPanel.hidden = !isHidden;

            if (isHidden) loadNotifications();
        });
    }

    if (markAllNotificationsRead) {
        markAllNotificationsRead.addEventListener("click", async () => {
            try {
                const response = await fetch(
                    `${notificationsAPI}/read-all/${encodeURIComponent(userId)}`,
                    { method: "PUT" }
                );

                if (!response.ok) {
                    throw new Error("Could not mark notifications as read.");
                }

                await loadNotifications();

            } catch (error) {
                console.error(error);
                alert("Unable to mark all notifications as read.");
            }
        });
    }

    document.addEventListener("click", event => {
        if (
            notificationPanel &&
            notificationButton &&
            !notificationPanel.hidden &&
            !notificationPanel.contains(event.target) &&
            !notificationButton.contains(event.target)
        ) {
            notificationPanel.hidden = true;
        }
    });

    loadNotifications();
    setInterval(loadNotifications, 30000);


    // ==========================================
    // 26. KEYBOARD ESCAPE SUPPORT
    // ==========================================

    document.addEventListener("keydown", event => {
        if (event.key !== "Escape") return;

        if (
            appointmentModal &&
            (
                appointmentModal.classList.contains("show") ||
                appointmentModal.classList.contains("active")
            )
        ) {
            closeAppointmentForm();
        }

        if (
            reminderModal &&
            (
                reminderModal.classList.contains("show") ||
                reminderModal.classList.contains("active")
            )
        ) {
            closeReminderForm();
        }

        closeSidebar();
    });


    // ==========================================
    // 27. INITIALISE DASHBOARD
    // ==========================================

    loadAppointments();
    loadReminders();
    checkAppointmentReminders();

    setInterval(() => {
        checkAppointmentReminders();
    }, 30000);

});
