package com.example.codereturners.controller.csrf;

import java.util.Map;

import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/auth")
public class CsrfController {
	
	@GetMapping("/csrf")
	public Map<String, String> getToken(HttpServletRequest request){
		
		CsrfToken csrfToken = (CsrfToken) request.getAttribute( CsrfToken.class.getName());
		
		return Map.of(
				"token", csrfToken.getToken(),
				"headerName", csrfToken.getHeaderName()
				);
	}

}
