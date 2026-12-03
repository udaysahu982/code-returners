package com.example.codereturners.controller.course;



import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.service.SectionItemService;

@RestController
@RequestMapping("/api/viewChapters")
@CrossOrigin(origins = "http://localhost:5173")
public class ViewChapterSections {

	@Autowired
	SectionItemService sectionService;
	
	@PostMapping("/sectionItems")
	public ResponseEntity<?> getSectionItems(@RequestBody Map<String, Object> req) {
		
		System.out.println("The getSection Item is called");
		
		Long courseId = Long.valueOf(req.get("courseId").toString());
		Long sectionId = Long.valueOf(req.get("sectionId").toString());
		
		List<SectionItem> allSectionItems = sectionService.findItemsByCourseAndSectionId(courseId, sectionId);
		return ResponseEntity.ok(allSectionItems);
	}
}
