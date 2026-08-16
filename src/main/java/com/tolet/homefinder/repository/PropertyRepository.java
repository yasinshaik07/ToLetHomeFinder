package com.tolet.homefinder.repository;

import com.tolet.homefinder.model.Property;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PropertyRepository
        extends JpaRepository<Property, Long> {

    List<Property> findByOwnerEmail(String ownerEmail);
}