package com.tolet.homefinder.controller;

import com.tolet.homefinder.model.HomeLocation;
import com.tolet.homefinder.repository.HomeLocationRepo;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/location")
public class HomeLocationApi {

    private final HomeLocationRepo repo;

    public HomeLocationApi(HomeLocationRepo repo) {
        this.repo = repo;
    }

    @PostMapping("/{propertyId}")
    public HomeLocation save(
            @PathVariable Long propertyId,
            @RequestBody HomeLocation location) {

        HomeLocation data =
                repo.findByPropertyId(propertyId)
                        .orElse(new HomeLocation());

        data.setPropertyId(propertyId);
        data.setLatitude(location.getLatitude());
        data.setLongitude(location.getLongitude());

        return repo.save(data);
    }

    @GetMapping("/{propertyId}")
    public ResponseEntity<HomeLocation> get(
            @PathVariable Long propertyId) {

        return repo.findByPropertyId(propertyId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}