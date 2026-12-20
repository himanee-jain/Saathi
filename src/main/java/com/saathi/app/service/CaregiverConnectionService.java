
package com.saathi.app.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import com.saathi.app.entity.AccountType;
import com.saathi.app.entity.CaregiverConnection;
import com.saathi.app.entity.ConnectionStatus;
import com.saathi.app.entity.User;
import com.saathi.app.repository.CaregiverConnectionRepository;
import com.saathi.app.repository.UserRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CaregiverConnectionService {

    private static final Logger logger =
            LoggerFactory.getLogger(CaregiverConnectionService.class);

    private final UserRepository userRepository;
    private final CaregiverConnectionRepository connectionRepository;
    private final PushNotificationService pushNotificationService;
    private final NotificationService notificationService;

    public CaregiverConnectionService(
            UserRepository userRepository,
            CaregiverConnectionRepository connectionRepository,
            PushNotificationService pushNotificationService,
            NotificationService notificationService) {

        this.userRepository = userRepository;
        this.connectionRepository = connectionRepository;
        this.pushNotificationService = pushNotificationService;
        this.notificationService = notificationService;
    }

    // CREATE CAREGIVER CONNECTION REQUEST
    @Transactional
    public CaregiverConnection createRequest(
            Long caregiverId,
            String elderName,
            String elderEmail,
            String elderMobile,
            String relationship) {

        User caregiver = userRepository.findById(caregiverId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Caregiver account not found.")
                );

        if (caregiver.getAccountType() != AccountType.CAREGIVER) {
            throw new IllegalArgumentException(
                    "Only caregiver accounts can send connection requests."
            );
        }

        if (elderEmail == null || elderEmail.isBlank()
                || elderName == null || elderName.isBlank()
                || elderMobile == null || elderMobile.isBlank()
                || relationship == null || relationship.isBlank()) {

            throw new IllegalArgumentException(
                    "All elder or individual details and relationship are required."
            );
        }

        String normalizedEmail =
                elderEmail.trim().toLowerCase(Locale.ROOT);

        User elder = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "No registered account was found with this email."
                        )
                );

        if (elder.getAccountType() != AccountType.ELDER
                && elder.getAccountType() != AccountType.INDIVIDUAL) {

            throw new IllegalArgumentException(
                    "The entered account is not registered as an elder or individual."
            );
        }

        if (elder.getFullName() == null
                || elder.getMobile() == null
                || !elder.getFullName().trim()
                        .equalsIgnoreCase(elderName.trim())
                || !elder.getMobile().trim().equals(elderMobile.trim())) {

            throw new IllegalArgumentException(
                    "The account name or mobile number does not match the registered details."
            );
        }

        if (caregiver.getId().equals(elder.getId())) {
            throw new IllegalArgumentException(
                    "You cannot connect an account to itself."
            );
        }

        if (connectionRepository
                .findByCaregiverAndElder(caregiver, elder)
                .isPresent()) {

            throw new IllegalArgumentException(
                    "A connection request already exists for this account."
            );
        }

        CaregiverConnection connection = new CaregiverConnection(
                caregiver,
                elder,
                relationship.trim()
        );

        CaregiverConnection savedConnection =
                connectionRepository.save(connection);

        String message = caregiver.getFullName()
                + " wants to connect with you as your caregiver.";

        notificationService.create(
                elder.getId(),
                "CARE_REQUEST",
                "New Caregiver Request",
                message,
                savedConnection.getId(),
                true
        );

        try {
            pushNotificationService.sendToUser(
                    elder.getId(),
                    "New Caregiver Request",
                    message,
                    "/html_files/dashboard.html"
            );
        } catch (Exception exception) {
            logger.error(
                    "Could not send caregiver request push notification.",
                    exception
            );
        }

        return savedConnection;
    }

    // APPROVE OR REJECT CONNECTION REQUEST
    @Transactional
    public CaregiverConnection respondToRequest(
            Long requestId,
            Long elderId,
            boolean approved) {

        User elder = userRepository.findById(elderId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Elder or individual account not found."
                        )
                );

        if (elder.getAccountType() != AccountType.ELDER
                && elder.getAccountType() != AccountType.INDIVIDUAL) {

            throw new IllegalArgumentException(
                    "Only elder or individual accounts can respond to requests."
            );
        }

        CaregiverConnection connection =
                connectionRepository.findByIdAndElder(requestId, elder)
                        .orElseThrow(() ->
                                new IllegalArgumentException(
                                        "Connection request not found."
                                )
                        );

        if (connection.getStatus() != ConnectionStatus.PENDING) {
            throw new IllegalArgumentException(
                    "This request has already been processed."
            );
        }

        connection.setStatus(
                approved
                        ? ConnectionStatus.APPROVED
                        : ConnectionStatus.REJECTED
        );

        CaregiverConnection savedConnection =
                connectionRepository.save(connection);

        Long caregiverId = connection.getCaregiver().getId();

        String message = approved
                ? elder.getFullName() + " approved your caregiver request."
                : elder.getFullName() + " rejected your caregiver request.";

        notificationService.create(
                caregiverId,
                "CONNECTION_UPDATE",
                approved
                        ? "Caregiver Request Approved"
                        : "Caregiver Request Rejected",
                message,
                savedConnection.getId(),
                false
        );

        notificationService.create(
                elder.getId(),
                "CONNECTION_UPDATE",
                approved
                        ? "Caregiver Request Approved"
                        : "Caregiver Request Rejected",
                approved
                        ? "You approved " + connection.getCaregiver().getFullName()
                            + " as your caregiver."
                        : "You rejected the caregiver request from "
                            + connection.getCaregiver().getFullName() + ".",
                savedConnection.getId(),
                false
        );

        try {
            pushNotificationService.sendToUser(
                    caregiverId,
                    approved
                            ? "Saathi - Request Approved!"
                            : "Saathi - Request Update",
                    message,
                    "/html_files/dashboard.html"
            );
        } catch (Exception exception) {
            logger.error(
                    "Could not send caregiver response push notification.",
                    exception
            );
        }

        return savedConnection;
    }

    // GET PENDING CAREGIVER REQUESTS
    @Transactional(readOnly = true)
    public List<CaregiverConnection> getPendingRequests(Long elderId) {

        User elder = userRepository.findById(elderId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Elder or individual account not found."
                        )
                );

        if (elder.getAccountType() != AccountType.ELDER
                && elder.getAccountType() != AccountType.INDIVIDUAL) {

            throw new IllegalArgumentException(
                    "Only elder or individual accounts can view pending requests."
            );
        }

        return connectionRepository.findByElderAndStatus(
                elder,
                ConnectionStatus.PENDING
        );
    }

    // CAREGIVER CONNECTION STATUS
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getCaregiverConnections(
            Long caregiverId) {

        User caregiver = userRepository.findById(caregiverId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Caregiver account not found.")
                );

        if (caregiver.getAccountType() != AccountType.CAREGIVER) {
            throw new IllegalArgumentException(
                    "Only caregiver accounts can check caregiver connection status."
            );
        }

        List<CaregiverConnection> connections =
                connectionRepository.findByCaregiver(caregiver);

        List<Map<String, Object>> results = new ArrayList<>();

        for (CaregiverConnection connection : connections) {

            Map<String, Object> item = new LinkedHashMap<>();

            item.put("requestId", connection.getId());
            item.put("elderName", connection.getElder().getFullName());
            item.put("elderEmail", connection.getElder().getEmail());
            item.put("relationship", connection.getRelationship());
            item.put("status", connection.getStatus().name());
            item.put("requestedAt", connection.getRequestedAt());
            item.put("respondedAt", connection.getRespondedAt());

            results.add(item);
        }

        return results;
    }

    // GET APPROVED CAREGIVERS FOR ELDER / INDIVIDUAL
    @Transactional(readOnly = true)
    public List<CaregiverConnection> getApprovedCaregivers(Long elderId) {

        User elder = userRepository.findById(elderId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Elder or individual account not found."
                        )
                );

        if (elder.getAccountType() != AccountType.ELDER
                && elder.getAccountType() != AccountType.INDIVIDUAL) {

            throw new IllegalArgumentException(
                    "Only elder or individual accounts can view caregivers."
            );
        }

        return connectionRepository.findByElderAndStatus(
                elder,
                ConnectionStatus.APPROVED
        );
    }
}
