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
	
	@PutMapping("/updateChapter")
	public ResponseEntity<?> editChapter(@RequestBody CourseSection req){
		
		CourseSection chapter = sectionServ.findById(req.getId());
		
		if( chapter == null ) {
			return ResponseEntity.notFound().build();
		}
		
		chapter.setTitle(req.getTitle());
		
		return ResponseEntity.ok( sectionServ.addCourseSection(chapter) );
		
	}
	
	@PutMapping(value = "/updateSectionItem", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> updateSection(@ModelAttribute SectionItemForm form) {
        if (form.getId() == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Section id is required"));
        }
        if (form.getTitle() == null || form.getTitle().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Title is required"));
        }
        try {
            SectionItem saved = itemServ.updateSectionItem(form);
            return ResponseEntity.ok(saved);
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(404).body(Map.of("message", e.getMessage()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("message", "Video upload failed. Please try again."));
        }
    }
}
