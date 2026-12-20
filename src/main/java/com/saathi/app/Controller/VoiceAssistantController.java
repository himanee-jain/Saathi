
package com.saathi.app.Controller;

import com.saathi.app.service.GeminiService;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/assistant")
@CrossOrigin(origins = "*")
public class VoiceAssistantController {

    private final GeminiService geminiService;

    public VoiceAssistantController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    // Receive recorded audio and understand the user's speech.
    @PostMapping(
            value = "/voice",
            consumes = MediaType.APPLICATION_OCTET_STREAM_VALUE
    )
    public ResponseEntity<Map<String, Object>> processVoice(
            @RequestBody byte[] audioBytes,

            @RequestHeader(
                    value = "X-Audio-Mime-Type",
                    required = false
            ) String audioMimeType,

            @RequestParam(
                    defaultValue = "English"
            ) String replyLanguage) {

        try {

            String reply = geminiService.generateAudioReply(
                    audioBytes,
                    audioMimeType,
                    replyLanguage
            );

            return ResponseEntity.ok(
                    Map.of(
                            "success", true,
                            "reply", reply
                    )
            );

        } catch (IllegalArgumentException exception) {

            return ResponseEntity.badRequest().body(
                    Map.of(
                            "success", false,
                            "message", exception.getMessage()
                    )
            );

        } catch (IllegalStateException exception) {

            return ResponseEntity.status(
                    HttpStatus.BAD_GATEWAY
            ).body(
                    Map.of(
                            "success", false,
                            "message", exception.getMessage()
                    )
            );
        }
    }
}
