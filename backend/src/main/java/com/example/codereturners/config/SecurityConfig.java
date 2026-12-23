//package com.example.codereturners.config;
//
//import java.util.List;
//
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.security.authentication.AuthenticationManager;
//import org.springframework.security.config.Customizer;
//import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
//import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
//import org.springframework.security.config.annotation.web.builders.HttpSecurity;
//import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
//import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.security.web.SecurityFilterChain;
//import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
//import org.springframework.security.web.context.SecurityContextRepository;
//import org.springframework.web.cors.CorsConfiguration;
//import org.springframework.web.cors.CorsConfigurationSource;
//import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
//
//@Configuration
//@EnableWebSecurity
//@EnableMethodSecurity
//public class SecurityConfig {
//	
//	 	@Bean
//	    PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
//
//	    @Bean
//	    AuthenticationManager authenticationManager(AuthenticationConfiguration cfg) throws Exception {
//	        return cfg.getAuthenticationManager();
//	    }
//
//	    @Bean
//	    SecurityContextRepository securityContextRepository() {
//	        return new HttpSessionSecurityContextRepository();
//	    }
//
//	    @Bean
//	    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
//	        http
//	            .cors(Customizer.withDefaults())
//	            .csrf(csrf -> csrf.disable())   // fine for dev; see note below
//	            .authorizeHttpRequests(auth -> auth
//	                .requestMatchers("/api/auth/login", "/api/auth/studentsignup", "/api/auth/instructorsignup").permitAll()
//	                .requestMatchers("/api/admin/**").hasRole("ADMIN")
//	                .requestMatchers("/api/instructor/**").hasRole("INSTRUCTOR")
//	                .requestMatchers("/api/student/**").hasRole("STUDENT")
//	                .anyRequest().authenticated()
//	            )
//	            .exceptionHandling(e -> e
//	                .authenticationEntryPoint((req, res, ex) -> res.sendError(401))
//	                .accessDeniedHandler((req, res, ex) -> res.sendError(403))
//	            );
//	        return http.build();
//	    }
//
//	    @Bean
//	    CorsConfigurationSource corsConfigurationSource() {
//	        CorsConfiguration cfg = new CorsConfiguration();
//	        cfg.setAllowedOrigins(List.of("http://localhost:5173", "http://localhost:3000"));
//	        cfg.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
//	        cfg.setAllowedHeaders(List.of("*"));
//	        cfg.setAllowCredentials(true);   // required for cookies
//	        UrlBasedCorsConfigurationSource src = new UrlBasedCorsConfigurationSource();
//	        src.registerCorsConfiguration("/**", cfg);
//	        return src;
//	    }
//
//}
