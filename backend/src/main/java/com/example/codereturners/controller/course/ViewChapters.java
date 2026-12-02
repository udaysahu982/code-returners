package com.example.codereturners.controller.course;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.service.CourseSectionService;

@RestController
@RequestMapping("/api/viewChapters")
@CrossOrigin(origins = "http://localhost:5173")
public class ViewChapters {

	@Autowired
	CourseSectionService sectionServ;
	
	@GetMapping("/{courseId}")
	public ResponseEntity<?> getChapter(@PathVariable Long courseId) {
	
		return ResponseEntity.ok(sectionServ.findByCourseId(courseId));
	}
}
