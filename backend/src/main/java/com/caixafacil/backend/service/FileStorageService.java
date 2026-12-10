package com.caixafacil.backend.service;

import org.springframework.web.multipart.MultipartFile;

public interface FileStorageService {

    String saveFile(MultipartFile file, String subFolder);

    void deleteFileByUrl(String fileUrl);
}
