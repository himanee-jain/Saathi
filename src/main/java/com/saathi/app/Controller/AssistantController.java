
package com.saathi.app.Controller;

import com.saathi.app.dto.AssistantRequest;
import com.saathi.app.service.GeminiService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/assistant")
@CrossOrigin(origins = "*")
public class AssistantController {

    private final GeminiService geminiService;

    public AssistantController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping("/chat")
    public ResponseEntity<?> chat(
            @Valid @RequestBody AssistantRequest request) {

        try {

            String reply = geminiService.generateReply(
                request.message(),
                request.language()
            );

            return ResponseEntity.ok(
                Map.of(
                    "success", true,
                    "reply", reply
                )
            );

        } catch (IllegalStateException exception) {

            return ResponseEntity.status(502).body(
                Map.of(
                    "success", false,
                    "message", exception.getMessage()
                )
            );
        }
    }
}
