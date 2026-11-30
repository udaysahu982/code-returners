package com.example.codereturners.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.codereturners.bean.EnrolledCourses;

@Repository
public interface EnrolledCoursesRepo extends JpaRepository<EnrolledCourses, Long> {

	public Boolean existsByUserIdOrCourseId(Long userId, Long courseId);
	
	public Boolean existsByUserId(Long userId);
	
	public List<EnrolledCourses> findByUserId(Long userId);
	
	public Boolean existsByUserIdAndCourseId(Long userId, Long courseId);
	
}
