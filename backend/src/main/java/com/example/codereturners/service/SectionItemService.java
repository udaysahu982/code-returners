package com.example.codereturners.service;

import java.io.IOException;
import java.util.List;
import java.util.NoSuchElementException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.codereturners.bean.SectionItem;
import com.example.codereturners.bean.SectionItemForm;
import com.example.codereturners.repository.SectionItemRepo;

import jakarta.transaction.Transactional;

@Service
@Transactional
public class SectionItemService {
	
	@Autowired
	SectionItemRepo repo;
	@Autowired
	MediaService mediaService;
	
	
	
	 public SectionItem addSectionItem(SectionItemForm form) throws IOException {
	        SectionItem item = new SectionItem();
	        item.setCourseId(form.getCourseId());
	        item.setSectionId(form.getSectionId());
	        item.setTitle(form.getTitle());
	        item.setDescription(form.getDescription());
	        item.setYtVidLink(blankToNull(form.getYtVidLink()));

	        if (hasFile(form.getVideo())) {
	            item.setVidLink(mediaService.uploadVideo(form.getVideo()));
	        }
	        if (hasFile(form.getPdf())) {
	            item.setPdfLink(mediaService.uploadPdf(form.getPdf()));
	        }
	        return repo.save(item);
	    }

	 public SectionItem updateSectionItem(SectionItemForm form) throws IOException {
	        SectionItem item = getSectionItem(form.getId());

	        item.setTitle(form.getTitle());
	        item.setDescription(form.getDescription());
	        item.setYtVidLink(blankToNull(form.getYtVidLink()));

	        // Video: new file replaces, removeVideo clears, otherwise keep current
	        if (hasFile(form.getVideo())) {
	            item.setVidLink(mediaService.uploadVideo(form.getVideo()));
	        } else if (form.isRemoveVideo()) {
	            item.setVidLink(null);
	        }

	        // PDF: same rule
	        if (hasFile(form.getPdf())) {
	            item.setPdfLink(mediaService.uploadPdf(form.getPdf()));
	        } else if (form.isRemovePdf()) {
	            item.setPdfLink(null);
	        }

	        return repo.save(item);
	    }

	 
	 
	    public SectionItem getSectionItem(Long id) {
	        return repo.findById(id)
	                .orElseThrow(() -> new NoSuchElementException("Section not found"));
	    }

	    private boolean hasFile(MultipartFile f) {
	        return f != null && !f.isEmpty();
	    }
	    
	    private String blankToNull(String s) {
	        return (s == null || s.isBlank()) ? null : s.trim();
	    }

//	    private byte[] readPdf(MultipartFile pdf) throws IOException {
//	        String type = pdf.getContentType();
//	        if (type == null || !type.equalsIgnoreCase("application/pdf")) {
//	            throw new IllegalArgumentException("Only PDF files are allowed");
//	        }
//	        return pdf.getBytes();
//	    }
//	
	
	public SectionItem findById(Long id) {
		return repo.findById(id).orElseThrow(()-> new RuntimeException("Item not found"));
	}
	
	
	 

		public List<SectionItem> findItemsByCourseAndSectionId(Long CourseId, Long sectionId){
			
			return repo.findAllByCourseIdAndSectionId(CourseId, sectionId);
		}
	
	public void deleteSectionItem(Long id) {
		repo.deleteById(id);
	}
	
	public void deleteAllSectionItemBySectionId(Long sectionId) {
		repo.deleteAllBySectionId(sectionId);
	}
	
	public void deleteAllSectionItemByCourseId(Long courseId) {
		repo.deleteAllByCourseId(courseId);
	}
	
	public List<SectionItem> findAllByCourseId(Long courseId){
	return repo.findAllByCourseId(courseId);	
	}
	
	
}
