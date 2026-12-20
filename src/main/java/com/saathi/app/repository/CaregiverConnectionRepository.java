
package com.saathi.app.repository;

import com.saathi.app.entity.CaregiverConnection;
import com.saathi.app.entity.ConnectionStatus;
import com.saathi.app.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CaregiverConnectionRepository
        extends JpaRepository<CaregiverConnection, Long> {

    List<CaregiverConnection> findByCaregiver(User caregiver);

    List<CaregiverConnection> findByElder(User elder);

    Optional<CaregiverConnection> findByIdAndElder(
        Long id,
        User elder
);

    Optional<CaregiverConnection> findByCaregiverAndElder(
            User caregiver,
            User elder
    );

    List<CaregiverConnection> findByElderAndStatus(
            User elder,
            ConnectionStatus status
    );
}
