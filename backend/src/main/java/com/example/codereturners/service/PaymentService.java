package com.example.codereturners.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.example.codereturners.bean.Course;
import com.example.codereturners.bean.EnrolledCourses;
import com.example.codereturners.bean.Payment;
import com.example.codereturners.bean.PriceBreakdown;
import com.example.codereturners.bean.verifyPaymentRequest;
import com.example.codereturners.repository.CourseRepo;
import com.example.codereturners.repository.EnrolledCoursesRepo;
import com.example.codereturners.repository.PaymentRepo;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;

import jakarta.transaction.Transactional;

@Service
public class PaymentService {

    private final RazorpayClient razorpayClient;
    private final CourseRepo courseRepository;
    private final PaymentRepo paymentRepository;
    private final EnrolledCoursesRepo enrolledCoursesRepository;
    
    
    private static final BigDecimal GST_RATE = new BigDecimal("18");
    private static final BigDecimal HUNDRED = new BigDecimal("100");

    @Value("${razorpay.key.id}")
    private String keyId;
    @Value("${razorpay.key.secret}")
    private String keySecret;

    public PaymentService(
            RazorpayClient razorpayClient,
            CourseRepo courseRepository,
            PaymentRepo paymentRepository,
            EnrolledCoursesRepo enrolledCoursesRepository) {

        this.razorpayClient = razorpayClient;
        this.courseRepository = courseRepository;
        this.paymentRepository = paymentRepository;
        this.enrolledCoursesRepository = enrolledCoursesRepository;
    }

//    here the order is create
    
    public JSONObject createOrder(Long courseId, Long userId) throws Exception {

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() ->
                    new RuntimeException("Course not found"));

        // Assuming course.getPrice() returns rupees.  getPrice().doubleValue() * 100
        PriceBreakdown price = calculatePrice(course);

        Long amount = price.totalAmount()
                .multiply(HUNDRED)
                .longValueExact();

        if (amount <= 0) {
            throw new RuntimeException("Invalid course price");
        }

        JSONObject orderRequest = new JSONObject();

        orderRequest.put("amount", amount);
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", "course_" + courseId);

        Order order = razorpayClient.orders.create(orderRequest);
        
        String gatewayOrderId = order.get("id").toString();

        // Save the payment attempt with the full GST breakdown
        Payment payment = new Payment();
        payment.setUserId(userId);
        payment.setCourseId(courseId);
        payment.setOrderId("course_" + courseId);
        payment.setGatewayOrderId(gatewayOrderId);
        payment.setCoursePrice(price.coursePrice());
        payment.setDiscountAmount(price.discountAmount());
        payment.setTaxableAmount(price.taxableAmount());
        payment.setGstRate(price.gstRate());
        payment.setCgstAmount(price.cgstAmount());
        payment.setSgstAmount(price.sgstAmount());
        payment.setIgstAmount(price.igstAmount());
        payment.setTotalAmount(price.totalAmount());
        payment.setPaymentStatus("CREATED");
        payment.setSignatureVerified(false);
        payment.setCreatedAt(LocalDateTime.now());
        payment.setUpdatedAt(LocalDateTime.now());
        paymentRepository.save(payment);

        JSONObject response = new JSONObject();

        response.put("orderId", order.get("id").toString());
        response.put("amount", amount);
        response.put("currency", "INR");
        response.put("key", keyId);
        response.put("courseTitle", course.getTitle());
        System.out.println("the order is created");

        return response;
    }
    
    private PriceBreakdown calculatePrice(Course course) {

        BigDecimal price = BigDecimal.valueOf(course.getPrice())
                .setScale(2, RoundingMode.HALF_UP);

        BigDecimal discount = BigDecimal.ZERO.setScale(2); // coupons can go here later
        BigDecimal taxable = price.subtract(discount);

        if (taxable.signum() <= 0) {
            throw new RuntimeException("Invalid course price");
        }

        BigDecimal gst = taxable.multiply(GST_RATE)
                .divide(HUNDRED, 2, RoundingMode.HALF_UP);

        // Same-state sale: split GST equally into CGST and SGST
        BigDecimal cgst = gst.divide(new BigDecimal("2"), 2, RoundingMode.HALF_UP);
        BigDecimal sgst = gst.subtract(cgst);
        BigDecimal igst = BigDecimal.ZERO.setScale(2);

        BigDecimal total = taxable.add(gst);

        return new PriceBreakdown(price, discount, taxable, GST_RATE, cgst, sgst, igst, total);
    }
    
    
    
    
    public PriceBreakdown getPriceSummary(Long courseId) {

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        return calculatePrice(course);
    }
    
    
    @Transactional
    public void verifyPayment(verifyPaymentRequest request) throws Exception {

        Payment payment = paymentRepository
                .findByGatewayOrderId(request.getRazorpayOrderId())
                .orElseThrow(() -> new RuntimeException("Payment record not found"));

        // The payment must belong to this user and this course
        if (!payment.getCourseId().equals(request.getCourseId())
                || !payment.getUserId().equals(request.getUserId())) {
            throw new RuntimeException("Payment does not match this course or user");
        }

        // Already processed (for example the page called verify twice)
        if ("PAID".equals(payment.getPaymentStatus())) {
            return;
        }

        // Check the signature using the secret key
        JSONObject attributes = new JSONObject();
        attributes.put("razorpay_order_id", request.getRazorpayOrderId());
        attributes.put("razorpay_payment_id", request.getRazorpayPaymentId());
        attributes.put("razorpay_signature", request.getRazorpaySignature());

        boolean valid = Utils.verifyPaymentSignature(attributes, keySecret);
        if (!valid) {
            throw new RuntimeException("Invalid payment signature");
        }

        // Update the payment
        payment.setGatewayPaymentId(request.getRazorpayPaymentId());
        payment.setSignatureVerified(true);
        payment.setPaymentStatus("PAID");
        payment.setPaymentDate(LocalDateTime.now());
        payment.setUpdatedAt(LocalDateTime.now());

        // Optional: store how they paid (upi, card...). Ignore if the lookup fails.
        try {
            payment.setPaymentMethod(
                    razorpayClient.payments.fetch(request.getRazorpayPaymentId())
                            .get("method").toString());
        } catch (Exception ignored) {
        }

        paymentRepository.save(payment);

        // Enroll the student (only once)
        if (!enrolledCoursesRepository.existsByUserIdAndCourseId(payment.getUserId(), payment.getCourseId())) {
        	System.out.println("The course is saving ");
            EnrolledCourses enrollment = new EnrolledCourses();
            enrollment.setUserId(payment.getUserId());
            enrollment.setCourseId(payment.getCourseId());
            enrollment.setPaymentId(payment.getId());
            enrollment.setEnrollmentDate(LocalDateTime.now());
            enrollment.setEnrollmentStatus("ACTIVE");
            enrolledCoursesRepository.save(enrollment);
        }
    }
}