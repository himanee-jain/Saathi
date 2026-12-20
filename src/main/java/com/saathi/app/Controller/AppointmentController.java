
package com.saathi.app.Controller;

import com.saathi.app.dto.AppointmentRequest;
import com.saathi.app.dto.AppointmentResponse;
import com.saathi.app.entity.Appointment;
import com.saathi.app.service.AppointmentService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    // ADD APPOINTMENT
    @PostMapping("/add")
    public ResponseEntity<?> addAppointment(
            @RequestBody AppointmentRequest request) {

        try {
            Appointment appointment =
                    appointmentService.addAppointment(request);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(createResponse(
                            true,
                            "Appointment added successfully.",
                            new AppointmentResponse(appointment)
                    ));

        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        }
    }

    // GET ALL APPOINTMENTS
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getAppointments(
            @PathVariable Long userId) {

        try {
            List<AppointmentResponse> appointments =
                    appointmentService.getAppointments(userId)
                            .stream()
                            .map(AppointmentResponse::new)
                            .collect(Collectors.toList());

            return ResponseEntity.ok(appointments);

        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        }
    }

    // GET UPCOMING APPOINTMENTS
    @GetMapping("/upcoming/{userId}")
    public ResponseEntity<?> getUpcomingAppointments(
            @PathVariable Long userId) {

        try {
            List<AppointmentResponse> appointments =
                    appointmentService.getUpcomingAppointments(userId)
                            .stream()
                            .map(AppointmentResponse::new)
                            .collect(Collectors.toList());

            return ResponseEntity.ok(appointments);

        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        }
    }

    // UPDATE APPOINTMENT
    @PutMapping("/update/{appointmentId}")
    public ResponseEntity<?> updateAppointment(
            @PathVariable Long appointmentId,
            @RequestBody AppointmentRequest request) {

        try {
            Appointment appointment =
                    appointmentService.updateAppointment(
                            appointmentId,
                            request
                    );

            return ResponseEntity.ok(createResponse(
                    true,
                    "Appointment updated successfully.",
                    new AppointmentResponse(appointment)
            ));

        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        }
    }

    // MARK APPOINTMENT COMPLETED
    @PutMapping("/complete/{appointmentId}/{userId}")
    public ResponseEntity<?> markCompleted(
            @PathVariable Long appointmentId,
            @PathVariable Long userId) {

        try {
            Appointment appointment =
                    appointmentService.markCompleted(
                            appointmentId,
                            userId
                    );

            return ResponseEntity.ok(createResponse(
                    true,
                    "Appointment marked as completed.",
                    new AppointmentResponse(appointment)
            ));

        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        }
    }

    // DELETE APPOINTMENT
    @DeleteMapping("/delete/{appointmentId}/{userId}")
    public ResponseEntity<?> deleteAppointment(
            @PathVariable Long appointmentId,
            @PathVariable Long userId) {

        try {
            appointmentService.deleteAppointment(
                    appointmentId,
                    userId
            );

            Map<String, Object> response = new LinkedHashMap<>();
            response.put("success", true);
            response.put("message", "Appointment deleted successfully.");

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            return badRequest(e.getMessage());
        }
    }

    // RESPONSE HELPER
    private Map<String, Object> createResponse(
            boolean success,
            String message,
            AppointmentResponse appointment) {

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("success", success);
        response.put("message", message);
        response.put("appointment", appointment);

        return response;
    }

    private ResponseEntity<Map<String, Object>> badRequest(
            String message) {

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("success", false);
        response.put("message", message);

        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(response);
    }
}
