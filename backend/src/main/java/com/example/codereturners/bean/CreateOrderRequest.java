package com.example.codereturners.bean;

public class CreateOrderRequest {

	private Long courseId;
    private Long userId;

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserd(Long userId) {
        this.userId = userId;
    }
}
