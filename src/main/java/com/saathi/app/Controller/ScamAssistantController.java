
package com.saathi.app.Controller;

import com.saathi.app.dto.ScamCheckRequest;
import com.saathi.app.dto.ScamCheckResponse;
import com.saathi.app.service.ScamAssistantService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/scam-assistant")
@CrossOrigin(origins = "*")
public class ScamAssistantController {

    private final ScamAssistantService scamAssistantService;

    public ScamAssistantController(
            ScamAssistantService scamAssistantService) {

        this.scamAssistantService = scamAssistantService;
    }

    // Analyse a suspicious message or situation.
    @PostMapping("/check")
    public ResponseEntity<ScamCheckResponse> checkScam(
            @Valid @RequestBody ScamCheckRequest request) {

        try {

            String analysis =
                    scamAssistantService.analyzeSuspiciousContent(
                            request.content(),
                            request.language()
                    );

            return ResponseEntity.ok(
                    new ScamCheckResponse(true, analysis)
            );

        } catch (IllegalArgumentException exception) {

            return ResponseEntity.badRequest().body(
                    new ScamCheckResponse(
                            false,
                            exception.getMessage()
                    )
            );

        } catch (IllegalStateException exception) {

            return ResponseEntity.status(HttpStatus.BAD_GATEWAY).body(
                    new ScamCheckResponse(
                            false,
                            "Saathi could not complete the scam analysis. Please try again."
                    )
            );
        }
    }
}
