package com.tolet.homefinder.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.UUID;

@Service
public class ImageStorageService {

    private final Path uploadFolder =
            Paths.get("uploads");

    public ImageStorageService() throws IOException {
        Files.createDirectories(uploadFolder);
    }

    public String save(MultipartFile file)
            throws IOException {

        String originalName =
                file.getOriginalFilename();

        String extension = "";

        if (originalName != null &&
                originalName.contains(".")) {

            extension =
                    originalName.substring(
                            originalName.lastIndexOf("."));
        }

        String fileName =
                UUID.randomUUID() + extension;

        Files.copy(
                file.getInputStream(),
                uploadFolder.resolve(fileName),
                StandardCopyOption.REPLACE_EXISTING
        );

        return fileName;
    }
}