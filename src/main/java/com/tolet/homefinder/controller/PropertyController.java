package com.tolet.homefinder.controller;

import com.tolet.model.Property;
import com.tolet.homefinder.repository.PropertyImageRepository;
import com.tolet.homefinder.repository.PropertyRepository;
import com.tolet.homefinder.service.PropertyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/properties")
public class PropertyController {

    private final PropertyService propertyService;
    private final PropertyRepository propertyRepository;
    private final PropertyImageRepository propertyImageRepository;

    public PropertyController(PropertyService propertyService,
                              PropertyRepository propertyRepository,
                              PropertyImageRepository propertyImageRepository) {
        this.propertyService = propertyService;
        this.propertyRepository = propertyRepository;
        this.propertyImageRepository = propertyImageRepository;
    }

    @GetMapping
    public List<Property> getAllProperties() {
        return propertyService.getAllProperties();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getProperty(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(propertyService.getProperty(id));
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping
    public Property addProperty(@RequestBody Property property) {
        return propertyService.addProperty(property);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProperty(@PathVariable Long id) {
        if (!propertyRepository.existsById(id)) {
            return ResponseEntity.status(404).body(Map.of("message", "Property not found"));
        }
        propertyImageRepository.deleteByPropertyId(id);
        propertyRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Property deleted"));
    }
}