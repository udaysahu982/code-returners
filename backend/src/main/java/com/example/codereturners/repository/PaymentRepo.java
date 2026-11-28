package com.example.codereturners.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.codereturners.bean.Payment;

public interface PaymentRepo extends JpaRepository<Payment, Long> {
	
	 Optional<Payment> findByGatewayOrderId(String gatewayOrderId);
	
}
