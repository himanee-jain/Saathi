
package com.saathi.app.repository;

import com.saathi.app.entity.PushSubscription;
import com.saathi.app.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PushSubscriptionRepository
        extends JpaRepository<PushSubscription, Long> {

    Optional<PushSubscription> findByEndpoint(String endpoint);

    List<PushSubscription> findByUser(User user);

    void deleteByEndpoint(String endpoint);

    void deleteByUser(User user);
}
