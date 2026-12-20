
package com.saathi.app.service;

import com.saathi.app.entity.PushSubscription;
import com.saathi.app.entity.User;
import com.saathi.app.repository.PushSubscriptionRepository;
import com.saathi.app.repository.UserRepository;

import nl.martijndwars.webpush.Notification;
import nl.martijndwars.webpush.PushService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PushNotificationService {

    private static final Logger logger =
            LoggerFactory.getLogger(PushNotificationService.class);

    private final PushService pushService;
    private final PushSubscriptionRepository subscriptionRepository;
    private final UserRepository userRepository;

    public PushNotificationService(
            PushService pushService,
            PushSubscriptionRepository subscriptionRepository,
            UserRepository userRepository) {

        this.pushService = pushService;
        this.subscriptionRepository = subscriptionRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public boolean sendToUser(
            Long userId,
            String title,
            String body,
            String url) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        List<PushSubscription> subscriptions =
                subscriptionRepository.findByUser(user);

        boolean delivered = false;

        for (PushSubscription subscription : subscriptions) {

            try {

                String payload =
                        "{\"title\":\"" + escapeJson(title) +
                        "\",\"body\":\"" + escapeJson(body) +
                        "\",\"url\":\"" + escapeJson(url) + "\"}";

                Notification notification = new Notification(
                        subscription.getEndpoint(),
                        subscription.getPublicKey(),
                        subscription.getAuthToken(),
                        payload
                );

                var response = pushService.send(notification);

                int statusCode =
                        response.getStatusLine().getStatusCode();

                if (statusCode == 404 || statusCode == 410) {

                    subscriptionRepository.delete(subscription);

                    logger.info("Expired subscription removed.");

                } else if (statusCode >= 200 && statusCode < 300) {

                    delivered = true;

                    logger.info("Push notification accepted.");

                } else {

                    logger.error(
                            "Push provider returned status: {}",
                            statusCode
                    );
                }

            } catch (Exception error) {

                logger.error(
                        "Unable to send push notification.",
                        error
                );
            }
        }

        return delivered;
    }

    private String escapeJson(String value) {

        if (value == null) return "";

        return value
                .replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r")
                .replace("\t", "\\t");
    }
}
