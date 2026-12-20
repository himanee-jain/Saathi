
document.addEventListener("DOMContentLoaded", () => {

    // Get logged-in user
    const userId =
        localStorage.getItem("saathiUserId") ||
        sessionStorage.getItem("saathiUserId");

    if (!userId) {
        window.location.href = "login.html";
        return;
    }

    // Local Python Strands service
    const AI_CHAT_URL =
        window.SAATHI_AI_CHAT_URL ||
        "http://localhost:8001/api/ai/chat";

    const form = document.getElementById("chatForm");
    const input = document.getElementById("messageInput");
    const sendButton = document.getElementById("sendButton");
    const messages = document.getElementById("messages");
    const status = document.getElementById("statusMessage");

    function addMessage(text, role) {

        const bubble = document.createElement("div");

        bubble.className = `bubble ${role}`;

        bubble.textContent = text;

        messages.appendChild(bubble);

        messages.scrollTop = messages.scrollHeight;
    }

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const message = input.value.trim();

        if (!message || sendButton.disabled) return;

        addMessage(message, "user");

        input.value = "";

        sendButton.disabled = true;

        status.textContent = "Saathi is thinking...";

        try {

            const response = await fetch(AI_CHAT_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: message,
                    user_id: Number(userId)
                })

            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    data.detail || `AI service returned ${response.status}`
                );
            }

            if (!data.reply) {
                throw new Error("Saathi returned an empty response.");
            }

            addMessage(data.reply, "assistant");

            status.textContent =
                "Saathi is here whenever you need help.";

        } catch (error) {

            console.error("Saathi chat error:", error);

            addMessage(
                "I'm sorry, I couldn't connect just now. Please try again.",
                "assistant"
            );

            status.textContent = error.message;

        } finally {

            sendButton.disabled = false;

            input.focus();
        }

    });

    // Enter to send; Shift + Enter for a new line
    input.addEventListener("keydown", (event) => {

        if (event.key === "Enter" && !event.shiftKey) {

            event.preventDefault();

            form.requestSubmit();
        }

    });

});
