package com.example.codereturners.controller.student;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.Course;
import com.example.codereturners.bean.EnrolledCourses;
import com.example.codereturners.service.CourseSectionService;
import com.example.codereturners.service.CourseService;
import com.example.codereturners.service.EnrolledCoursesService;

@RestController
@RequestMapping("/api/student")
public class StudentCourseOperations {
	
	@Autowired
	CourseService courseService;
	@Autowired
	CourseSectionService csServ;
	@Autowired
	EnrolledCoursesService enrolledService;
	
	
	@PostMapping("/viewEnrolledCourses")
	public ResponseEntity<?> viewEnrolledCourses(@RequestBody Map<String, Long> req){
		
		Long userId = req.get("userId");
		
		if(userId == null || userId == 0) {
			return ResponseEntity.badRequest().body("Invalid user ID");
		}
		
		List<EnrolledCourses> allEnrolledCourses = (List<EnrolledCourses>)enrolledService.findEnrolledByUserId(userId);
		
		List<Course> enrolledCourseData = new ArrayList<>();
		
		for(EnrolledCourses course : allEnrolledCourses) {
			
		try {
				enrolledCourseData.add(courseService.findCourseById(course.getCourseId()));
		}
		catch(RuntimeException ex) {
			System.out.println("Missing course ID: " + course.getCourseId() );
		}
		
	}
		
		return ResponseEntity.ok(enrolledCourseData);	
	}
	
	@GetMapping("/{courseId}")
	public ResponseEntity<?> getChapter(@PathVariable Long courseId) {
	
		return ResponseEntity.ok(csServ.findByCourseId(courseId));
	}

	

}
