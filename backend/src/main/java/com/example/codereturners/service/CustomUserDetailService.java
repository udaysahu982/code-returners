package com.example.codereturners.service;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import com.example.codereturners.bean.AppUser;

public class CustomUserDetailService implements UserDetailsService {
	
	private final UserService userServ;
	

	public CustomUserDetailService(UserService userServ) {
		super();
		this.userServ = userServ;
	}



	@Override
	public UserDetails loadUserByUsername(String username)
			throws UsernameNotFoundException {
		
		AppUser user = userServ.findByEmailOrPhone(username, username);
		
		if(user == null) {
			throw new UsernameNotFoundException("user not found");
		}
		
		// TODO Auto-generated method stub
		return User.builder()
				.username(user.getName())
				.password(user.getPass())
				.roles(user.getRole().name())
				.build();
	}

}
