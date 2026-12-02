package com.example.codereturners.controller.course;



import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.service.SectionItemService;

public class ViewChapterSections {

	@Autowired
	SectionItemService sectionService;
	
	public ResponseEntity<?> getSectionItems(@RequestBody Map<String, Object> req) {
		
		Long courseId = Long.valueOf(req.get("courseId").toString());
		Long sectionId = Long.valueOf(req.get("sectionId").toString());
		
		List<SectionItem> allSectionItems = sectionService.findItemsByCourseAndSectionId(courseId, sectionId);
		return ResponseEntity.ok(allSectionItems);
	}
}
