package com.tolet.homefinder;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = {"com.tolet.homefinder", "com.tolet.model"})
@EntityScan(basePackages = {"com.tolet.model", "com.tolet.homefinder.model"})
@EnableJpaRepositories(basePackages = {"com.tolet.homefinder.repository"})
public class HomefinderApplication {

    public static void main(String[] args) {
        SpringApplication.run(HomefinderApplication.class, args);
    }
}