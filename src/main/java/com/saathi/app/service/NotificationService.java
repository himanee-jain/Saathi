
package com.saathi.app.service;

import com.saathi.app.entity.Notification;
import com.saathi.app.entity.User;
import com.saathi.app.repository.NotificationRepository;
import com.saathi.app.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            UserRepository userRepository) {

        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Notification create(
            Long userId,
            String type,
            String title,
            String message,
            Long relatedId,
            boolean actionRequired) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found."));

        Notification notification = new Notification(
                user, type, title, message, relatedId, actionRequired
        );

        return notificationRepository.save(notification);
    }

    @Transactional(readOnly = true)
    public List<Notification> getAll(Long userId) {

        User user = getUser(userId);

        return notificationRepository
                .findByUserOrderByCreatedAtDesc(user);
    }

    @Transactional(readOnly = true)
    public List<Notification> getUnread(Long userId) {

        User user = getUser(userId);

        return notificationRepository
                .findByUserAndReadFalseOrderByCreatedAtDesc(user);
    }

    @Transactional(readOnly = true)
    public long getUnreadCount(Long userId) {

        User user = getUser(userId);

        return notificationRepository.countByUserAndReadFalse(user);
    }

    @Transactional
    public void markAsRead(Long notificationId, Long userId) {

        User user = getUser(userId);

        Notification notification = notificationRepository
                .findById(notificationId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Notification not found."));

        if (!notification.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException(
                    "You cannot update another user's notification.");
        }

        notification.setRead(true);
        notificationRepository.save(notification);
    }

    @Transactional
    public void markAllAsRead(Long userId) {

        User user = getUser(userId);

        List<Notification> notifications =
                notificationRepository
                        .findByUserAndReadFalseOrderByCreatedAtDesc(user);

        notifications.forEach(notification ->
                notification.setRead(true));

        notificationRepository.saveAll(notifications);
    }

    private User getUser(Long userId) {

        return userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found."));
    }
}
