package com.example.codereturners.controller.course;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.NoSuchElementException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.codereturners.bean.CourseSection;
import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.bean.SectionItemForm;
import com.example.codereturners.service.CourseSectionService;
import com.example.codereturners.service.SectionItemService;


@CrossOrigin(origins = "http://localhost:5173")
public class AddChapter {
	
	@Autowired
	CourseSectionService sectionServ;
	
	@Autowired
	SectionItemService itemServ;

	
	
	
    
//    @RestController
//    @RequestMapping("/api/chapter")
//    public class SectionItemViewController {
//
//        private final SectionItemService itemServ;
//
//        public SectionItemViewController(SectionItemService itemServ) {
//            this.itemServ = itemServ;
//        }
//    }

//        @GetMapping("/sectionItem/{id}/pdf")
//        public ResponseEntity<?> getPdf(@PathVariable Long id,
//                                        @RequestParam(defaultValue = "false") boolean download) {
//            try {
//                SectionItem item = itemServ.getSectionItem(id);
//                byte[] data = item.getFile();
//                if (data == null || data.length == 0) {
//                    return ResponseEntity.status(404).body(Map.of("message", "No PDF for this section"));
//                }
//
//                String name = item.getTitle().replaceAll("[^\\w\\- ]", "").trim();
//                if (name.isEmpty()) name = "section-" + id;
//
//                ContentDisposition disposition = (download
//                        ? ContentDisposition.attachment()
//                        : ContentDisposition.inline())
//                        .filename(name + ".pdf", StandardCharsets.UTF_8)
//                        .build();
//
//                return ResponseEntity.ok()
//                        .contentType(MediaType.APPLICATION_PDF)
//                        .header(HttpHeaders.CONTENT_DISPOSITION, disposition.toString())
//                        .body(data);
//            } catch (NoSuchElementException e) {
//                return ResponseEntity.status(404).body(Map.of("message", e.getMessage()));
//            }
//        }
   
        }
	


