package com.example.codereturners.service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;

@Service
public class MediaService {
	
	@Autowired
	public Cloudinary cloudinary;
	
	 public String uploadImage(MultipartFile file) throws IOException {
	        Map<?, ?> result = cloudinary.uploader().upload(
	                file.getBytes(),
	                ObjectUtils.asMap(
	                        "resource_type", "image",
	                        "folder", "codereturners/images"));
	        return (String) result.get("secure_url");
	    }

	    public String uploadVideo(MultipartFile file) throws IOException {
	        String contentType = file.getContentType();
	        if (contentType == null || !contentType.startsWith("video/")) {
	            throw new IllegalArgumentException("Only video files are allowed");
	        }

	        // Temp file on disk, so the whole video is not held in memory
	        File temp = Files.createTempFile("video-", ".upload").toFile();
	        try {
	            file.transferTo(temp);
	            Map<?, ?> result = cloudinary.uploader().uploadLarge(
	                    temp,
	                    ObjectUtils.asMap(
	                            "resource_type", "video",
	                            "folder", "codereturners/videos",
	                            "chunk_size", 6_000_000)); // 6 MB chunks
	            return (String) result.get("secure_url");
	        } finally {
	            temp.delete();
	        }
	    }

	    public String uploadPdf(MultipartFile file) throws IOException {
	        String contentType = file.getContentType();
	        if (contentType == null || !contentType.equalsIgnoreCase("application/pdf")) {
	            throw new IllegalArgumentException("Only PDF files are allowed");
	        }

	        byte[] bytes = file.getBytes();
	        // A real PDF always starts with "%PDF" (stops renamed files)
	        if (bytes.length < 4 || bytes[0] != '%' || bytes[1] != 'P' || bytes[2] != 'D' || bytes[3] != 'F') {
	            throw new IllegalArgumentException("This file is not a valid PDF");
	        }

	        // Cloudinary stores PDFs under resource_type "image".
	        // The returned URL ends in .pdf and opens inline in the browser.
	        Map<?, ?> result = cloudinary.uploader().upload(
	                bytes,
	                ObjectUtils.asMap(
	                        "resource_type", "image",
	                        "folder", "codereturners/pdfs"));
	        return (String) result.get("secure_url");
	    }

}
