package com.tolet.homefinder.repository;

import com.tolet.model.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PropertyRepository extends JpaRepository<Property, Long> {
    List<Property> findByPropertyTypeIgnoreCase(String propertyType);
    List<Property> findByLocationContainingIgnoreCase(String location);

    java.util.List<com.tolet.model.Property> findByOwnerEmail(String ownerEmail);
}

