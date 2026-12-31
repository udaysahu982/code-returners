package com.example.codereturners.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.codereturners.bean.AppUser;
import com.example.codereturners.repository.UserRepo;

import jakarta.transaction.Transactional;

@Service
@Transactional
public class UserService {
	
	@Autowired
	UserRepo repo;

	public AppUser addUser(AppUser user) {
		return repo.save(user);
	}
	
	public AppUser findbyEmail(String email) {
		return repo.findByEmail(email);
	}
	
	public AppUser findByPhone(String phone) {
		return repo.findByPhone(phone);
	}
	
	public boolean existsByEmail(String email) {
		return repo.existsByEmail(email);
	}
	
	public boolean existsByPhone(String phone) {
		return repo.existsByPhone(phone);
	}
	
	public AppUser findByEmailOrPhone(String email, String phone) {
		return repo.findByEmailOrPhone(email, phone);
	}
	
	public boolean existsByEmailOrPhone(String email, String phone) {
		return repo.existsByEmailOrPhone(email, phone);
	}
}
