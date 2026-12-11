package com.example.codereturners.controller.course;

import java.io.IOException;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.service.SectionItemService;

@Controller
public class CourseSectionItemController {
	
	@Autowired
	SectionItemService serv;

	
	@PostMapping("/addSectionItem")
	public String addSectionItem(@ModelAttribute("item") SectionItem item, @RequestParam(value = "uploadedFile", required = false)
    MultipartFile uploadedFile) throws IOException {
		
		 if (uploadedFile != null && !uploadedFile.isEmpty()) {
		        item.setFile(uploadedFile.getBytes());
		    }
		
		System.out.println("add Section item opened");
		serv.addSectionItem(item);
		System.out.println("item added successfully");
		return "redirect:/openViewSectionItems?courseId="+item.getCourseId()+"&sectionId="+item.getSectionId();
	}
	

	
	@PostMapping("/editSectionItem")
	public String editSectionItem(@ModelAttribute SectionItem item, @RequestParam("id") Long id, @RequestParam(value = "uploadedFile", required = false)
    MultipartFile uploadedFile) throws IOException {
		
		System.out.println("the item is now updating ");
		
		 if (uploadedFile != null && !uploadedFile.isEmpty()) {
		        item.setFile(uploadedFile.getBytes());
		    }
		
		serv.updateSectionItem(item, id);
		
		System.out.println("item updated success");
		return "redirect:/openViewSectionItems?courseId="+item.getCourseId()+"&sectionId="+item.getSectionId();
	}
	
	
	@GetMapping("/viewSectionItemFile")
	public ResponseEntity<byte[]> viewSectionItemFile(@RequestParam Long id) {

		System.out.println("file view is opened");
		
	    SectionItem item = serv.findById(id); // Get item from service

	    if (item == null || item.getFile() == null
	            || item.getFile().length == 0) {
	        return ResponseEntity.notFound().build();
	    }

	    return ResponseEntity.ok()
	            .contentType(MediaType.APPLICATION_PDF)
	            .header(HttpHeaders.CONTENT_DISPOSITION,
	                    "inline; filename=\"section-item-" + id + ".pdf\"")
	            .body(item.getFile());
	}
	
	
}
