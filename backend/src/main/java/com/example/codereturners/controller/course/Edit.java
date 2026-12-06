package com.example.codereturners.controller.course;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.Course;
import com.example.codereturners.bean.CourseSection;
import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.service.CourseSectionService;
import com.example.codereturners.service.SectionItemService;

@RestController
@RequestMapping("/api/edit")
@CrossOrigin(origins = "http://localhost:5173")
public class Edit {
	
	@Autowired
	CourseSectionService sectionServ;
	@Autowired
	SectionItemService itemServ;
	
	@PutMapping("/updateChapter")
	public ResponseEntity<?> editChapter(@RequestBody CourseSection req){
		
		CourseSection chapter = sectionServ.findById(req.getId());
		
		if( chapter == null ) {
			return ResponseEntity.notFound().build();
		}
		
		chapter.setTitle(req.getTitle());
		
		return ResponseEntity.ok( sectionServ.addCourseSection(chapter) );
		
	}
	
	@PutMapping("/updateSectionItem")
	public ResponseEntity<?> editChapterSection(@RequestBody SectionItem req){
		
		SectionItem sectionItem = itemServ.findById(req.getId());
		if(sectionItem == null) {
			return ResponseEntity.notFound().build();
		}
		
		sectionItem.setTitle(req.getTitle());
		sectionItem.setDescription(req.getDescription());
		sectionItem.setVidLink(req.getVidLink());
		
		return ResponseEntity.ok(itemServ.addSectionItem(sectionItem));
	}
}
