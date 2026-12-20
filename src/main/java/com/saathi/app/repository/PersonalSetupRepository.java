
package com.saathi.app.repository;

import com.saathi.app.entity.PersonalSetup;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PersonalSetupRepository
        extends JpaRepository<PersonalSetup, Long> {

    Optional<PersonalSetup> findByUserId(Long userId);

    boolean existsByUserId(Long userId);
}
