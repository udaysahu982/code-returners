package com.example.codereturners.controller.auth;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.LoginRequest;
import com.example.codereturners.bean.Role;
import com.example.codereturners.bean.AppUser;
import com.example.codereturners.service.UserService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {
	
	
	
	
	private final AuthenticationManager authenticationManager;
	private final SecurityContextRepository contextRepository;
	private final UserService serv;
	private final PasswordEncoder passwordEncoder;
	
	
	
	public AuthController(AuthenticationManager authenticationManager, SecurityContextRepository contextRepository,
			UserService serv, PasswordEncoder passwordEncoder) {
		super();
		this.authenticationManager = authenticationManager;
		this.contextRepository = contextRepository;
		this.serv = serv;
		this.passwordEncoder = passwordEncoder;
	}

	@PostMapping("/studentsignup")
	public ResponseEntity<?> studentRegister(@RequestBody AppUser user) {
	
		if(serv.existsByEmail(user.getEmail())) {
			 return ResponseEntity
					 .status(HttpStatus.CONFLICT)
					 .body("This Email already used");
		}
		
		if(serv.existsByPhone(user.getPhone())) {
			return  ResponseEntity
					 .status(HttpStatus.CONFLICT)
					 .body("This Phone already used");
		}
		
		System.out.println("The controller student signup is called");
		user.setRegDate(LocalDateTime.now());
		user.setRole(Role.ROLE_STUDENT);
		
		serv.addUser(user);
		
		return ResponseEntity
				.status(HttpStatus.CREATED)
				.body("signup successful");
		
	}
	
	@PostMapping("/instructorsignup")
	public ResponseEntity<?> instructorRegister(@RequestBody AppUser user) {
	
		if(serv.existsByEmail(user.getEmail())) {
			 return ResponseEntity
					 .status(HttpStatus.CONFLICT)
					 .body("This Email already used");
		}
		
		if(serv.existsByPhone(user.getPhone())) {
			return  ResponseEntity
					 .status(HttpStatus.CONFLICT)
					 .body("This Phone already used");
		}
		
		System.out.println("The controller student signup is called");
		user.setRegDate(LocalDateTime.now());
		user.setRole(Role.ROLE_INSTRUCTOR);
		
		serv.addUser(user);
		
		return ResponseEntity
				.status(HttpStatus.CREATED)
				.body("signup successful");
		
	}
	
	@PostMapping("/login")
	public ResponseEntity<?> login(
			@RequestBody LoginRequest request, 
			HttpServletRequest httpRequest, 
			HttpServletResponse httpResponse){
	
		String identifier = request.getIdentifier();
		String password = request.getPassword();
		
		if(identifier == null || password == null) {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Missing credentials");
		}
				
		AppUser user=serv.findByEmailOrPhone(identifier, identifier);
		
		if(user == null || !password.equals(user.getPass())) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Credentials");
		}
		
		Map<String, Object> response = new HashMap<>();
		response.put("message", "login success");
		response.put("id", user.getId());
		response.put("name", user.getName());
		response.put("email", user.getEmail());
		response.put("phone", user.getPhone());
		response.put("role", user.getRole());
		
		return ResponseEntity.ok(response);		
		
	}
	

	
}
