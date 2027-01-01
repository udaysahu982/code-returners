package com.example.codereturners.controller.course;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.Course;
import com.example.codereturners.service.CourseService;
import com.example.codereturners.service.EnrolledCoursesService;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "http://localhost:5173")
public class ViewCourses {
	
	@Autowired
	CourseService courseService;
	@Autowired
	EnrolledCoursesService enrolledService;
	
	//public
	
	@GetMapping("/viewAllCourses")
	public ResponseEntity<List<Course>> viewAllCourses(){
		
		List<Course> courses = courseService.viewAllCourses();
		System.out.println(courses.toString());
		
		return ResponseEntity.ok(courses);	
		}
	
	//public
	
	
	
	
	
	
	
	@PostMapping("/checkEnrolledCourse")
	public ResponseEntity<?> checkEnrolledCourse(@RequestBody Map<String, Object> req) {
		
		Long userId = Long.valueOf(req.get("userId").toString());
		Long courseId = Long.valueOf(req.get("courseId").toString());
		
		Boolean isEnrolled = enrolledService.existsByUserIdAndCourseId(userId, courseId);
		
		return ResponseEntity.ok(isEnrolled);
			
	}
	
	@GetMapping("/findByCategoryId/{categoryId}")
	public ResponseEntity<?> findByCategoryId(@PathVariable Long categoryId){
		
		List<Course> courses = courseService.findByCategoryId(categoryId);
		
		return ResponseEntity.ok(courses);
	}
	
	
}
