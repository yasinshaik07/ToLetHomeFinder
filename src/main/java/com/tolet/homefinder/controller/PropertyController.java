package com.tolet.homefinder.controller;

import com.tolet.homefinder.model.Property;
import com.tolet.homefinder.service.PropertyService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/properties")
public class PropertyController {

    private final PropertyService propertyService;

    public PropertyController(
            PropertyService propertyService) {

        this.propertyService = propertyService;
    }

    @GetMapping
    public List<Property> getAllProperties() {

        return propertyService
                .getAllProperties();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getProperty(
            @PathVariable Long id) {

        try {

            return ResponseEntity.ok(
                    propertyService
                            .getProperty(id)
            );

        } catch (RuntimeException e) {

            return ResponseEntity
                    .status(404)
                    .body(
                            Map.of(
                                    "message",
                                    e.getMessage()
                            )
                    );
        }
    }

    @PostMapping
    public Property addProperty(
            @RequestBody Property property) {

        return propertyService
                .addProperty(property);
    }
}