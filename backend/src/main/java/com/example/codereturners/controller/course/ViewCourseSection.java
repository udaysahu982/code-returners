package com.example.codereturners.controller.course;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.codereturners.bean.CourseSection;
import com.example.codereturners.service.CourseSectionService;

public class ViewCourseSection {
	
	@Autowired
	CourseSectionService sectionServ;

	@GetMapping("getSectionData/{courseId}")
	public ResponseEntity<?> getSectionData(@PathVariable Long courseId){
		
		CourseSection section = (CourseSection)sectionServ.findByCourseId(courseId);
		
		return ResponseEntity.ok(section);
	}
	
}
