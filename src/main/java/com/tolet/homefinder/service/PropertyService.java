package com.tolet.homefinder.service;

import com.tolet.model.Property;
import com.tolet.homefinder.repository.PropertyRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PropertyService {

    private final PropertyRepository propertyRepository;

    public PropertyService(PropertyRepository propertyRepository) {
        this.propertyRepository = propertyRepository;
    }

    public List<Property> getAllProperties() {
        return propertyRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    public Property getProperty(Long id) {
        return propertyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found"));
    }

    public Property addProperty(Property property) {
        if (property.getStatus() == null || property.getStatus().isBlank()) {
            property.setStatus("Available");
        }
        property.setAvailable("Available".equalsIgnoreCase(property.getStatus()));
        return propertyRepository.save(property);
    }

    public java.util.List<com.tolet.model.Property> getOwnerProperties(String ownerEmail) { return propertyRepository.findByOwnerEmail(ownerEmail); }

    public void deleteProperty(Long id) { propertyRepository.deleteById(id); }
}

