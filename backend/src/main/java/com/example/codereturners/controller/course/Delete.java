package com.example.codereturners.controller.course;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.CourseSection;
import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.repository.SectionItemRepo;
import com.example.codereturners.service.CourseSectionService;
import com.example.codereturners.service.CourseService;
import com.example.codereturners.service.SectionItemService;

import jakarta.transaction.Transactional;

@RestController
@RequestMapping("/api/instructor/delete")
@CrossOrigin(origins = "http://localhost:5173")
@Transactional
public class Delete {
	
	@Autowired
	CourseService serv;
	@Autowired
	CourseSectionService sectionServ;
	@Autowired
	SectionItemService itemServ;
	
	


	
	
	
}
