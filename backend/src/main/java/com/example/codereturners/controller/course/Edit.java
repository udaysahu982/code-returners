package com.example.codereturners.controller.course;

import java.io.IOException;
import java.util.Map;
import java.util.NoSuchElementException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.Course;
import com.example.codereturners.bean.CourseSection;
import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.bean.SectionItemForm;
import com.example.codereturners.service.CourseSectionService;
import com.example.codereturners.service.SectionItemService;

@RestController
@RequestMapping("/api/instructor/edit")
@CrossOrigin(origins = "http://localhost:5173")
public class Edit {
	
	@Autowired
	CourseSectionService sectionServ;
	@Autowired
	SectionItemService itemServ;
	

	
}
