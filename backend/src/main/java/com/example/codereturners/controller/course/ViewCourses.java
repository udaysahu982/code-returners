package com.example.codereturners.controller.course;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.Course;
import com.example.codereturners.bean.EnrolledCourses;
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
	
	@GetMapping("/viewAllCourses")
	public ResponseEntity<List<Course>> viewAllCourses(){
		
		List<Course> courses = courseService.viewAllCourses();
		System.out.println(courses.toString());
		
		return ResponseEntity.ok(courses);	
		}
	
	
	@GetMapping("/viewCourse/{courseId}")
	public ResponseEntity<?> viewCourse(@PathVariable Long courseId) {
		
		System.out.println("The view course is called with id is " + courseId);
		Course course = courseService.findCourseById(courseId);
		System.out.println("course service is called " + courseId + "with this id");
		return ResponseEntity.ok(course);
	}
	
	
	@PostMapping("/viewcreatedCourses")
	public ResponseEntity<?> viewCreatedCourse(@RequestBody Map<String, Long> req){
		
		Long facultyId = req.get("facultyId");
		
		if(facultyId == null || facultyId == 0) {
			return ResponseEntity.badRequest().body("Invalid faculty id");	
			}
				
		List<Course> allCreatedCourses = courseService.findByFacultyId(facultyId);
		
		if(allCreatedCourses.isEmpty() || allCreatedCourses == null) {
			return ResponseEntity.status(HttpStatus.CONFLICT).body("Course not available... unable to find courses");
		}
		return ResponseEntity.ok(allCreatedCourses);
		
	}
	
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
	
	@PostMapping("/checkEnrolledCourse")
	public ResponseEntity<?> checkEnrolledCourse(@RequestBody Map<String, Object> req) {
		
		Long userId = Long.valueOf(req.get("userId").toString());
		Long courseId = Long.valueOf(req.get("courseId").toString());
		
		Boolean isEnrolled = enrolledService.existsByUserIdAndCourseId(userId, courseId);
		
		return ResponseEntity.ok(isEnrolled);
			
	}
	
//	find course by category id
	@GetMapping("/findByCategoryId/{categoryId}")
	public ResponseEntity<?> findByCategoryId(@PathVariable Long categoryId){
		List<Course> course = courseService.findByCategoryId(categoryId);
		
		if(course == null || course.isEmpty()) {
			return ResponseEntity.ok("not found");
		}
		
		return ResponseEntity.ok(course);
	}
	
	
	
}
