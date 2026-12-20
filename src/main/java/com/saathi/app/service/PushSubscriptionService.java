
package com.saathi.app.service;

import com.saathi.app.entity.AccountType;
import com.saathi.app.entity.PushSubscription;
import com.saathi.app.entity.User;
import com.saathi.app.repository.PushSubscriptionRepository;
import com.saathi.app.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PushSubscriptionService {

    private final PushSubscriptionRepository subscriptionRepository;
    private final UserRepository userRepository;

    public PushSubscriptionService(
            PushSubscriptionRepository subscriptionRepository,
            UserRepository userRepository) {

        this.subscriptionRepository = subscriptionRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public void saveSubscription(
            Long userId,
            String endpoint,
            String publicKey,
            String authToken) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                    new RuntimeException("User not found.")
                );

        if (user.getAccountType() != AccountType.CAREGIVER) {
            throw new RuntimeException(
                "Only caregiver accounts can register for these notifications."
            );
        }

        if (endpoint == null || endpoint.isBlank()
                || publicKey == null || publicKey.isBlank()
                || authToken == null || authToken.isBlank()) {

            throw new IllegalArgumentException(
                "Invalid push subscription details."
            );
        }

        PushSubscription subscription =
                subscriptionRepository.findByEndpoint(endpoint)
                        .orElseGet(PushSubscription::new);

        subscription.setUser(user);
        subscription.setEndpoint(endpoint);
        subscription.setPublicKey(publicKey);
        subscription.setAuthToken(authToken);

        subscriptionRepository.save(subscription);
    }

    @Transactional
    public void deleteSubscription(String endpoint) {

        if (endpoint != null && !endpoint.isBlank()) {
            subscriptionRepository.deleteByEndpoint(endpoint);
        }
    }
}
