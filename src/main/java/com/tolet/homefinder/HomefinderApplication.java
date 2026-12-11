package com.tolet.homefinder;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = {"com.tolet", "com.tolet.homefinder"})
@EnableJpaRepositories(basePackages = {"com.tolet", "com.tolet.homefinder"})
public class HomefinderApplication {
    public static void main(String[] args) {
        SpringApplication.run(HomefinderApplication.class, args);
    }
}
