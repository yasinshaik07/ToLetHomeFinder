package com.tolet.homefinder.controller;

import com.tolet.homefinder.model.Property;
import com.tolet.homefinder.service.PropertyService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/owner")
public class OwnerController {

    private final PropertyService propertyService;

    public OwnerController(
            PropertyService propertyService) {

        this.propertyService = propertyService;
    }

    @GetMapping("/properties")
    public List<Property> getOwnerProperties(
            @RequestParam String email) {

        return propertyService
                .getOwnerProperties(email);
    }

    @DeleteMapping("/properties/{id}")
    public ResponseEntity<?> deleteProperty(
            @PathVariable Long id) {

        try {

            propertyService.deleteProperty(id);

            return ResponseEntity.ok(
                    Map.of(
                            "message",
                            "Property deleted successfully"
                    )
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(
                            Map.of(
                                    "message",
                                    e.getMessage()
                            )
                    );
        }
    }
}