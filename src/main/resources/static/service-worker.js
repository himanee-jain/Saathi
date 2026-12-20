
self.addEventListener("push", event => {

    let data = {
        title: "Saathi",
        body: "You have a new update.",
        url: "/"
    };

    if (event.data) {
        try {
            data = {
                ...data,
                ...event.data.json()
            };
        } catch (error) {
            console.error("Push notification data error:", error);
        }
    }

    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            icon: "/images/Saathi_logo.png",
            badge: "/images/Saathi_logo.png",
            data: {
                url: data.url || "/"
            }
        })
    );
});

self.addEventListener("notificationclick", event => {

    event.notification.close();

    const targetUrl = new URL(
        event.notification.data.url || "/",
        self.location.origin
    ).href;

    event.waitUntil(
        clients.matchAll({
            type: "window",
            includeUncontrolled: true
        }).then(windowClients => {

            for (const client of windowClients) {

                if (client.url === targetUrl && "focus" in client) {
                    return client.focus();
                }
            }

            return clients.openWindow(targetUrl);
        })
    );
});
