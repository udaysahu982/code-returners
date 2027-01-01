package com.example.codereturners.controller.instructor;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.bean.SectionItemForm;
import com.example.codereturners.service.SectionItemService;

@RestController
@RequestMapping("/api/instructor/section")
public class SectionItemOperations {
	
	@Autowired
	private SectionItemService siServ;
	

	@PostMapping("/sectionItems")
	public ResponseEntity<?> getSectionItems(@RequestBody Map<String, Object> req) {
		
		System.out.println("The getSection Item is called");
		
		Long courseId = Long.valueOf(req.get("courseId").toString());
		Long sectionId = Long.valueOf(req.get("sectionId").toString());
		
		List<SectionItem> allSectionItems = siServ.findItemsByCourseAndSectionId(courseId, sectionId);
		return ResponseEntity.ok(allSectionItems);
	}
	
	 // @ModelAttribute (not @RequestBody) because the data arrives as multipart/form-data
    @PostMapping(value = "/addSectionItem", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> addSection(@ModelAttribute SectionItemForm form) {
    	
        if (form.getTitle() == null || form.getTitle().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Title is required"));
        }
        
        try {
            SectionItem saved = siServ.addSectionItem(form);
            return ResponseEntity.ok(saved); // React uses resp.data as the new item
        } 
        
        catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        } 
        
        catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("message", "Video upload failed. Please try again."));
        }
    }
    

	@PutMapping(value = "/updateSectionItem", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> updateSection(@ModelAttribute SectionItemForm form) {
        if (form.getId() == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Section id is required"));
        }
        if (form.getTitle() == null || form.getTitle().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Title is required"));
        }
        try {
            SectionItem saved = siServ.updateSectionItem(form);
            return ResponseEntity.ok(saved);
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(404).body(Map.of("message", e.getMessage()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("message", "Video upload failed. Please try again."));
        }
    }
    
    
    @DeleteMapping("/deleteSectionItem/{id}")
	public ResponseEntity<?> deleteSectionItem(@PathVariable Long id){
		
		SectionItem item = siServ.findById(id);
		if(item == null ) return ResponseEntity.notFound().build();
		
		siServ.deleteSectionItem(id);
		
		return ResponseEntity.ok().build();
		
	}
    

}
