package com.tolet.homefinder.controller;

import com.tolet.model.PropertyImage;
import com.tolet.homefinder.repository.PropertyImageRepository;
import com.tolet.homefinder.service.ImageStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/property-images")
public class PropertyImageController {

    private final PropertyImageRepository repository;
    private final ImageStorageService imageStorageService;

    public PropertyImageController(PropertyImageRepository repository, ImageStorageService imageStorageService) {
        this.repository = repository;
        this.imageStorageService = imageStorageService;
    }

    @PostMapping("/{propertyId}")
    public ResponseEntity<?> uploadImages(@PathVariable Long propertyId, @RequestParam("images") MultipartFile[] images) {
        try {
            List<PropertyImage> savedImages = new ArrayList<>();
            for (MultipartFile image : images) {
                if (image != null && !image.isEmpty()) {
                    String fileName = imageStorageService.save(image);
                    savedImages.add(repository.save(new PropertyImage(propertyId, fileName)));
                }
            }
            return ResponseEntity.ok(savedImages);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("message", "Image upload failed: " + e.getMessage()));
        }
    }

    @GetMapping("/{propertyId}")
    public List<PropertyImage> getImages(@PathVariable Long propertyId) {
        return repository.findByPropertyId(propertyId);
    }
}