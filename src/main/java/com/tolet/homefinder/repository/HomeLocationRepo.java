package com.tolet.homefinder.repository;

import com.tolet.homefinder.model.HomeLocation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface HomeLocationRepo
        extends JpaRepository<HomeLocation, Long> {

    Optional<HomeLocation> findByPropertyId(Long propertyId);
}