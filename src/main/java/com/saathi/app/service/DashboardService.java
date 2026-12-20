
package com.saathi.app.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.saathi.app.dto.DashboardResponse;
import com.saathi.app.entity.AccountType;
import com.saathi.app.entity.CaregiverConnection;
import com.saathi.app.entity.PersonalSetup;
import com.saathi.app.entity.User;
import com.saathi.app.repository.CaregiverConnectionRepository;
import com.saathi.app.repository.PersonalSetupRepository;
import com.saathi.app.repository.UserRepository;

@Service
@Transactional(readOnly = true)
public class DashboardService {

    private final UserRepository userRepository;
    private final PersonalSetupRepository personalSetupRepository;
    private final CaregiverConnectionRepository connectionRepository;

    public DashboardService(
            UserRepository userRepository,
            PersonalSetupRepository personalSetupRepository,
            CaregiverConnectionRepository connectionRepository) {

        this.userRepository = userRepository;
        this.personalSetupRepository = personalSetupRepository;
        this.connectionRepository = connectionRepository;
    }

    public DashboardResponse getDashboard(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                    new IllegalArgumentException("User account not found.")
                );

        DashboardResponse response = new DashboardResponse();

        // USER DETAILS
        response.setUserId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setAccountType(user.getAccountType().name());
        response.setAssistantLanguage(user.getAssistantLanguage());
        response.setSetupCompleted(user.isSetupCompleted());

        // PERSONAL SETUP DETAILS
        PersonalSetup setup = personalSetupRepository
                .findByUserId(userId)
                .orElse(null);

        if (setup != null) {

            response.setCurrentStep(setup.getCurrentStep());

            response.setWakeTime(setup.getWakeTime());
            response.setBreakfastTime(setup.getBreakfastTime());
            response.setLunchTime(setup.getLunchTime());
            response.setDinnerTime(setup.getDinnerTime());
            response.setBedTime(setup.getBedTime());
            response.setCheckInTime(setup.getCheckInTime());

            response.setMealReminders(setup.isMealReminders());
            response.setHydrationReminders(setup.isHydrationReminders());
            response.setMedicineReminders(setup.isMedicineReminders());
            response.setMovementReminders(setup.isMovementReminders());
            response.setGreetingReminders(setup.isGreetingReminders());
            response.setWellnessCheckIns(setup.isWellnessCheckIns());

            response.setNotificationsEnabled(
                    setup.isNotificationsEnabled()
            );

        } else {
            response.setCurrentStep(1);
        }

        // CARE CIRCLE DETAILS
        List<DashboardResponse.CareCircleMember> members =
                new ArrayList<>();

        if (user.getAccountType() == AccountType.CAREGIVER) {

            // Caregiver sees elders/individuals they requested to connect with.
            List<CaregiverConnection> connections =
                    connectionRepository.findByCaregiver(user);

            for (CaregiverConnection connection : connections) {

                User connectedUser = connection.getElder();

                members.add(createMember(
                        connection,
                        connectedUser
                ));
            }

        } else {

            // Elder/individual sees caregivers who requested a connection.
            List<CaregiverConnection> connections =
                    connectionRepository.findByElder(user);

            for (CaregiverConnection connection : connections) {

                User connectedUser = connection.getCaregiver();

                members.add(createMember(
                        connection,
                        connectedUser
                ));
            }
        }

        response.setCareCircleMembers(members);

        return response;
    }

    private DashboardResponse.CareCircleMember createMember(
            CaregiverConnection connection,
            User connectedUser) {

        DashboardResponse.CareCircleMember member =
                new DashboardResponse.CareCircleMember();

        member.setConnectionId(connection.getId());
        member.setUserId(connectedUser.getId());
        member.setFullName(connectedUser.getFullName());
        member.setEmail(connectedUser.getEmail());
        member.setRelationship(connection.getRelationship());
        member.setStatus(connection.getStatus().name());

        return member;
    }
}
