package com.tolet.homefinder.controller;

import com.tolet.homefinder.model.PropertyImage;
import com.tolet.homefinder.repository.PropertyImageRepository;
import com.tolet.homefinder.service.ImageStorageService;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/property-images")
public class PropertyImageController {

    private final PropertyImageRepository repository;
    private final ImageStorageService imageStorageService;

    public PropertyImageController(
            PropertyImageRepository repository,
            ImageStorageService imageStorageService) {

        this.repository = repository;
        this.imageStorageService = imageStorageService;
    }

    @PostMapping("/{propertyId}")
    public List<PropertyImage> uploadImages(
            @PathVariable Long propertyId,
            @RequestParam("images") MultipartFile[] images)
            throws IOException {

        List<PropertyImage> savedImages = new ArrayList<>();

        for (MultipartFile image : images) {

            if (!image.isEmpty()) {

                String fileName =
                        imageStorageService.save(image);

                PropertyImage saved =
                        repository.save(
                                new PropertyImage(
                                        propertyId,
                                        fileName
                                )
                        );

                savedImages.add(saved);
            }
        }

        return savedImages;
    }

    @GetMapping("/{propertyId}")
    public List<PropertyImage> getImages(
            @PathVariable Long propertyId) {

        return repository.findByPropertyId(propertyId);
    }
}
