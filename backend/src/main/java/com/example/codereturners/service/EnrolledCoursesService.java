package com.example.codereturners.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import com.example.codereturners.bean.EnrolledCourses;
import com.example.codereturners.repository.EnrolledCoursesRepo;

public class EnrolledCoursesService {
	
	@Autowired
	EnrolledCoursesRepo enrolledCourseRepo;
	
	public List<EnrolledCourses> findEnrolledByUserId(Long userId){
		
		return enrolledCourseRepo.findByUserId(userId);
	}

}
