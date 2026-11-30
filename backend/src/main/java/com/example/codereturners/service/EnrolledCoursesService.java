package com.example.codereturners.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.codereturners.bean.EnrolledCourses;
import com.example.codereturners.repository.EnrolledCoursesRepo;

@Service
public class EnrolledCoursesService {
	
	@Autowired
	EnrolledCoursesRepo enrolledCourseRepo;
	
	public List<EnrolledCourses> findEnrolledByUserId(Long userId){
		
		return enrolledCourseRepo.findByUserId(userId);
	}
	
	public Boolean existsByUserIdAndCourseId(Long userId, Long courseId) {
		
		return enrolledCourseRepo.existsByUserIdAndCourseId(userId, courseId);
	}

}
