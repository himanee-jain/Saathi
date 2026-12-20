
// =========================================
// SAATHI SERVICE WORKER REGISTRATION
// =========================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", async () => {

        try {

            const registration =
                await navigator.serviceWorker.register(
                    "/src/main/resources/static/service-worker.js",
                    {
                        scope: "/src/main/resources/static/"
                    }
                );

            console.log(
                "Saathi Service Worker registered:",
                registration.scope
            );

        } catch (error) {

            console.error(
                "Service Worker registration failed:",
                error
            );
        }
    });
}


// =========================================
// CONVERT VAPID PUBLIC KEY
// =========================================

function urlBase64ToUint8Array(base64String) {

    const padding = "=".repeat(
        (4 - base64String.length % 4) % 4
    );

    const base64 = (
        base64String + padding
    )
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    const rawData = window.atob(base64);

    return Uint8Array.from(
        [...rawData].map(char => char.charCodeAt(0))
    );
}


// =========================================
// REGISTER CAREGIVER PUSH SUBSCRIPTION
// =========================================

async function enableSaathiPushNotifications() {

    try {

        if (!("serviceWorker" in navigator) ||
            !("PushManager" in window)) {

            throw new Error(
                "Push notifications are not supported by this browser."
            );
        }

        const userId = localStorage.getItem("saathiUserId");

        const accountType =
            localStorage.getItem("saathiAccountType");

        if (!userId || accountType !== "CAREGIVER") {

            throw new Error(
                "Only logged-in caregiver accounts can enable these notifications."
            );
        }

        const permission =
            await Notification.requestPermission();

        if (permission !== "granted") {

            throw new Error(
                "Notification permission was not granted."
            );
        }

        const keyResponse = await fetch(
            "http://localhost:8080/api/push/public-key"
        );

        if (!keyResponse.ok) {

            throw new Error(
                "Unable to retrieve the notification public key."
            );
        }

        const keyData = await keyResponse.json();

        if (!keyData.success || !keyData.publicKey) {

            throw new Error(
                "The notification public key is missing."
            );
        }

        const registration =
            await navigator.serviceWorker.ready;

        let subscription =
            await registration.pushManager.getSubscription();

        if (!subscription) {

            subscription =
                await registration.pushManager.subscribe({

                    userVisibleOnly: true,

                    applicationServerKey:
                        urlBase64ToUint8Array(
                            keyData.publicKey
                        )
                });
        }

        const subscriptionData = subscription.toJSON();

        const response = await fetch(
            "http://localhost:8080/api/push/subscribe",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    userId: Number(userId),

                    endpoint: subscriptionData.endpoint,

                    publicKey: subscriptionData.keys.p256dh,

                    authToken: subscriptionData.keys.auth
                })
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {

            throw new Error(
                result.message ||
                "Unable to save the push subscription."
            );
        }

        console.log(
            "Saathi push notifications enabled successfully."
        );

        return {
            success: true,
            message: "Notifications enabled successfully."
        };

    } catch (error) {

        console.error(
            "Saathi push notification error:",
            error
        );

        return {
            success: false,
            message: error.message
        };
    }
}
