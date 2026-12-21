
package com.example.codereturners.controller.category;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.Category;
import com.example.codereturners.service.CategoryService;

@RestController
@RequestMapping("/api/category")
@CrossOrigin(origins = "http://localhost:5173")
public class CategoryController {

    @Autowired
    CategoryService serv;

    // Add new category
    @PostMapping("/addCategory")
    public ResponseEntity<String> addCategory(
            @RequestBody Category category) {

        serv.addCategory(category);

        return ResponseEntity.ok("Category added successfully");
    }

    // View all categories
    @GetMapping("/viewAllCategories")
    public ResponseEntity<List<Category>> viewCategories() {

        List<Category> categories = serv.getAllCategories();

        return ResponseEntity.ok(categories);
    }

    // Get category by ID for editing
    @GetMapping("/openEditCategory/{id}")
    public ResponseEntity<Category> openEditCategory(
            @PathVariable Long id) {

        Category category = serv.getCategoryById(id);

        return ResponseEntity.ok(category);
    }

    // Update category
    @PutMapping("/updateCategory")
    public ResponseEntity<String> updateCategory(
            @RequestBody Category category) {

        serv.updateCategory(category);

        return ResponseEntity.ok("Category updated successfully");
    }

    // Delete category
    @DeleteMapping("/deleteCategory/{id}")
    public ResponseEntity<String> deleteCategory(
            @PathVariable Long id) {

        serv.deleteCategory(id);

        return ResponseEntity.ok("Category deleted successfully");
    }
}
