package com.example.codereturners.controller.course;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.CourseSection;
import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.service.CourseSectionService;
import com.example.codereturners.service.CourseService;
import com.example.codereturners.service.SectionItemService;

@RestController
@RequestMapping("/api/chapter")
@CrossOrigin(origins = "http://localhost:5173")
public class AddChapter {
	
	@Autowired
	CourseSectionService sectionServ;
	
	@Autowired
	SectionItemService itemServ;

	@PostMapping("/addChapter")
	public ResponseEntity<?> addChapter(@RequestBody CourseSection req){
		
		CourseSection section = new CourseSection();
		section.setCourseId(req.getCourseId());
		section.setTitle(req.getTitle());
		
		sectionServ.addCourseSection(section);
		
		return ResponseEntity.ok("Chapter Added");
	}
	
	@PostMapping(value="/addSectionItem", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<?> addSection(@RequestBody SectionItem req){
		
		SectionItem item = new SectionItem();
		item.setCourseId(req.getCourseId());
		item.setSectionId(req.getSectionId());
		item.setTitle(req.getTitle());
		item.setDescription(req.getDescription());
		item.setVidLink(req.getVidLink());
		
		itemServ.addSectionItem(item);
		
		return ResponseEntity.ok("Section added Successfully");
	}
	
	
}
