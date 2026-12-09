package com.example.codereturners.controller.category;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.Category;
import com.example.codereturners.service.CategoryService;

@RestController
@RequestMapping("/api/category")
@CrossOrigin(origins = "http://localhost:5173")
public class CategoryController {
	
	@Autowired
	CategoryService serv;

	
	@PostMapping("/addCategory")
	public String addCategory(@ModelAttribute Category category) {
		
		System.out.println("Category added");
		serv.addCategory(category);
		return "redirect/viewAllCategory";
	}
	
	@GetMapping("/viewAllCategories")
	public ResponseEntity<?> viewCategories(Model model) {
		System.out.println("view All Categories");
	        
		List<Category> category = serv.getAllCategories();
		
		return ResponseEntity.ok(category);
	       
	    }
	
	  // Open edit page
    @GetMapping("/openEditCategory")
    public String openEditCategory(@RequestParam Long id, Model model) {

        model.addAttribute("category", serv.getCategoryById(id));
        return "editCategory";
    }

    // Update category
    @PostMapping("/updateCategory")
    public String updateCategory(@ModelAttribute Category category) {

        serv.updateCategory(category);
        return "redirect:/viewAllCategory";
    }

    // Delete category
    @GetMapping("/deleteCategory")
    public String deleteCategory(@RequestParam Long id) {
        serv.deleteCategory(id);
        return "redirect:/viewAllCategory";
    }
	
}
