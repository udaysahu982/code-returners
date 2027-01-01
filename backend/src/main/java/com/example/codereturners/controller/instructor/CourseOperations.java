package com.example.codereturners.controller.instructor;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.cloudinary.Cloudinary;
import com.example.codereturners.bean.Course;
import com.example.codereturners.bean.CourseForm;
import com.example.codereturners.service.CourseSectionService;
import com.example.codereturners.service.CourseService;
import com.example.codereturners.service.MediaService;
import com.example.codereturners.service.SectionItemService;


@RestController
@RequestMapping("/api/instructor/course")
public class CourseOperations {
	
	@Autowired
	private  CourseService courseService;
	
	@Autowired
    public final Cloudinary cloudinary;
	
	@Autowired
	CourseSectionService csServ;
	@Autowired
	SectionItemService siServ;
	@Autowired
	MediaService imgServ;
	

    CourseOperations(Cloudinary cloudinary) {
        this.cloudinary = cloudinary;
    }
	
	
	@PostMapping(
			value = "/createcourse",
	        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
	        )
	public ResponseEntity<String> createCourse(@ModelAttribute CourseForm courseForm) throws IOException {
		
		System.out.println("Create course is called");
		MultipartFile image = courseForm.getImage();
		
		String imageUrl = imgServ.uploadImage(image);
		
		Course course = new Course();
		
		course.setFacultyId(courseForm.getFacultyId());
		course.setCategoryId(courseForm.getCategory_id());
	    course.setTitle(courseForm.getTitle());
	    course.setDescription(courseForm.getDescription());
	    course.setLevel(courseForm.getLevel());
	    course.setPrice(courseForm.getPrice());
	    
	    course.setImageUrl(imageUrl);
		
	    courseService.addCourse(course);
		
		return ResponseEntity.status(HttpStatus.CREATED).body("Course Successfully Created");
	}
	
	@DeleteMapping("/deleteCourse/{id}")
	public ResponseEntity<?> deleteCourse(@PathVariable Long id){
		
		siServ.deleteAllSectionItemByCourseId(id);
		csServ.deleteAllSectionByCourseId(id);
		courseService.deleteCourse(id);
		
		return ResponseEntity.ok().build();
		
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
	
}
