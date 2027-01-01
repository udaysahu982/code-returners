package com.example.codereturners.controller.instructor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.CourseSection;
import com.example.codereturners.service.CourseSectionService;
import com.example.codereturners.service.SectionItemService;

@RestController
@RequestMapping("/api/instructor/chapter")
public class ChapterOperations {
	
	@Autowired
	private CourseSectionService csServ;
	@Autowired
	SectionItemService siServ;
	
	
	@GetMapping("/viewChapters/{courseId}")
	public ResponseEntity<?> getChapter(@PathVariable Long courseId) {
	
		return ResponseEntity.ok(csServ.findByCourseId(courseId));
	}
	
	@PostMapping("/addChapter")
	public ResponseEntity<?> addChapter(@RequestBody CourseSection req){
		
		CourseSection section = new CourseSection();
		section.setCourseId(req.getCourseId());
		section.setTitle(req.getTitle());
		
		csServ.addCourseSection(section);
		
		return ResponseEntity.ok("Chapter Added");
	}
	
	@PutMapping("/updateChapter")
	public ResponseEntity<?> editChapter(@RequestBody CourseSection req){
		
		CourseSection chapter = csServ.findById(req.getId());
		
		if( chapter == null ) {
			return ResponseEntity.notFound().build();
		}
		
		chapter.setTitle(req.getTitle());
		
		return ResponseEntity.ok( csServ.addCourseSection(chapter) );
		
	}
	
	@DeleteMapping("/deleteChapter/{id}")
	public ResponseEntity<?> deleteChapter(@PathVariable Long id){
		
	 CourseSection section = csServ.findById(id);
	 if(section == null) {
		  return ResponseEntity.notFound().build();
	 }
	 
	 csServ.deleteSection(id);
	 siServ.deleteAllSectionItemBySectionId(id);
	 
	 return ResponseEntity.ok().build();	
	}

}
