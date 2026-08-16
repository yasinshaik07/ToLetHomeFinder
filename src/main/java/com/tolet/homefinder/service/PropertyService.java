package com.tolet.homefinder.service;

import com.tolet.homefinder.model.Property;
import com.tolet.homefinder.repository.PropertyRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PropertyService {

    private final PropertyRepository propertyRepository;

    public PropertyService(
            PropertyRepository propertyRepository) {

        this.propertyRepository = propertyRepository;
    }

    public List<Property> getAllProperties() {
        return propertyRepository.findAll();
    }

    public Property getProperty(Long id) {

        return propertyRepository
                .findById(id)
                .orElseThrow(
                        () -> new RuntimeException(
                                "Property not found"
                        )
                );
    }

    public Property addProperty(Property property) {

        if (property.getAvailable() == null) {
            property.setAvailable(true);
        }

        return propertyRepository.save(property);
    }

    public List<Property> getOwnerProperties(
            String ownerEmail) {

        return propertyRepository
                .findByOwnerEmail(ownerEmail);
    }

    public void deleteProperty(Long id) {

        if (!propertyRepository.existsById(id)) {
            throw new RuntimeException(
                    "Property not found"
            );
        }

        propertyRepository.deleteById(id);
    }
}