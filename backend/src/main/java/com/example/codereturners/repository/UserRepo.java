package com.example.codereturners.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.codereturners.bean.AppUser;

@Repository
public interface UserRepo extends JpaRepository<AppUser, Long> {

	public AppUser findByEmail(String email);
	
	public AppUser findByPhone(String phone);
	
	public boolean existsByEmail(String email);
	
	public boolean existsByPhone(String phone);
	
	public AppUser findByEmailOrPhone(String email, String phone);
	
	public boolean existsByEmailOrPhone(String email, String phone);

}
