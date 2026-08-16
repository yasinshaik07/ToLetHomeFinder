package com.tolet.homefinder.controller;

import com.tolet.homefinder.model.Property;
import com.tolet.homefinder.model.User;
import com.tolet.homefinder.repository.PropertyRepository;
import com.tolet.homefinder.repository.UserRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserRepository userRepository;
    private final PropertyRepository propertyRepository;

    public AdminController(
            UserRepository userRepository,
            PropertyRepository propertyRepository) {

        this.userRepository = userRepository;
        this.propertyRepository = propertyRepository;
    }

    @GetMapping("/summary")
    public Map<String, Long> getSummary() {

        return Map.of(
                "users",
                userRepository.count(),

                "properties",
                propertyRepository.count()
        );
    }

    @GetMapping("/users")
    public List<User> getUsers() {

        return userRepository.findAll();
    }

    @GetMapping("/properties")
    public List<Property> getProperties() {

        return propertyRepository.findAll();
    }
}