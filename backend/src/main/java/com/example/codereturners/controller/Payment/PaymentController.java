package com.example.codereturners.controller.Payment;


import java.util.Map;

import org.json.JSONObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.CreateOrderRequest;
import com.example.codereturners.bean.verifyPaymentRequest;
import com.example.codereturners.service.PaymentService;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin(origins = "http://localhost:5173")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }
    
    

    @PostMapping("/createorder")
    public ResponseEntity<?> createOrder(
            @RequestBody CreateOrderRequest request) {
    	System.out.println("The payment controller is called");

        try {
            JSONObject order = paymentService.createOrder(request.getCourseId(), request.getUserId());

            return ResponseEntity.ok(order.toMap());

        } catch (Exception e) {
        	  e.printStackTrace();
            return ResponseEntity.badRequest()
                    .body(e.getClass().getSimpleName() + ": " + e.getMessage());
        }
    }
    
    
    @GetMapping("/summary/{courseId}")
    public ResponseEntity<?> getSummary(@PathVariable Long courseId) {
        try {
            return ResponseEntity.ok(paymentService.getPriceSummary(courseId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Called after the Razorpay popup succeeds: verifies, marks PAID, enrolls
    @PostMapping("/verify-payment")
    public ResponseEntity<?> verifyPayment(@RequestBody verifyPaymentRequest request) {
    	
    	System.out.println("===== PAYMENT VERIFICATION =====");
    	System.out.println("Course ID: " + request.getCourseId());
    	System.out.println("Student ID: " + request.getUserId());
    	System.out.println("Razorpay Order ID: " + request.getRazorpayOrderId());
    	System.out.println("Razorpay Payment ID: " + request.getRazorpayPaymentId());
    	System.out.println("Razorpay Signature: " + request.getRazorpaySignature());
    	
        try {
            paymentService.verifyPayment(request);
            return ResponseEntity.ok(Map.of("message", "Payment verified and course enrolled"));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    
}
