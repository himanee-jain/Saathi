
package com.saathi.app.Controller;

import org.springframework.beans.factory.annotation.Value;
import com.saathi.app.dto.PushSubscriptionRequest;
import com.saathi.app.service.PushSubscriptionService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/push")
@CrossOrigin(origins = "*")
public class PushSubscriptionController {

    private final PushSubscriptionService subscriptionService;

    public PushSubscriptionController(
            PushSubscriptionService subscriptionService) 
            {
                
        this.subscriptionService = subscriptionService;
    }

    @Value("${saathi.push.public-key}")
private String publicKey;

@GetMapping("/public-key")
public ResponseEntity<?> getPublicKey() {

    return ResponseEntity.ok(
        Map.of(
            "success", true,
            "publicKey", publicKey
        )
    );
}

    @PostMapping("/subscribe")
    public ResponseEntity<?> subscribe(
            @RequestBody PushSubscriptionRequest request) {

        try {

            if (request.getUserId() == null) {
                return ResponseEntity.badRequest().body(
                    Map.of("success", false,
                           "message", "User ID is required.")
                );
            }

            subscriptionService.saveSubscription(
                request.getUserId(),
                request.getEndpoint(),
                request.getPublicKey(),
                request.getAuthToken()
            );

            return ResponseEntity.ok(
                Map.of(
                    "success", true,
                    "message", "Push subscription saved successfully."
                )
            );

        }  catch (RuntimeException error) { 

            return ResponseEntity.badRequest().body(
                Map.of(
                    "success", false,
                    "message", error.getMessage() == null
                        ? "Unable to save subscription."
                        : error.getMessage()
                )
            );
        }
    }

    @DeleteMapping("/unsubscribe")
    public ResponseEntity<?> unsubscribe(
            @RequestParam String endpoint) {

        subscriptionService.deleteSubscription(endpoint);

        return ResponseEntity.ok(
            Map.of(
                "success", true,
                "message", "Push subscription removed."
            )
        );
    }
}
