package com.example.codereturners.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.codereturners.bean.EnrolledCourses;

public interface EnrolledCoursesRepo extends JpaRepository<EnrolledCourses, Long> {

	public Boolean existsByUserIdOrCourseId(Long userId, Long courseId);
}
