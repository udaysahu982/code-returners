package com.example.codereturners.bean;

import org.springframework.web.multipart.MultipartFile;


public class SectionItemForm {

    private Long id;               // only when editing
    private Long courseId;
    private Long sectionId;
    private String title;
    private String description;
    private String ytVidLink;

    private MultipartFile video;   // video file -> uploaded to Cloudinary
    private boolean removeVideo;   // edit only

    private MultipartFile pdf;     // PDF file -> stored in DB (section_item.file_data)
    private boolean removePdf;     // edit only

    public SectionItemForm() {
        super();
    }
    
    

    public SectionItemForm(Long id, Long courseId, Long sectionId, String title, String description, String ytVidLink,
			MultipartFile video, boolean removeVideo, MultipartFile pdf, boolean removePdf) {
		super();
		this.id = id;
		this.courseId = courseId;
		this.sectionId = sectionId;
		this.title = title;
		this.description = description;
		this.ytVidLink = ytVidLink;
		this.video = video;
		this.removeVideo = removeVideo;
		this.pdf = pdf;
		this.removePdf = removePdf;
	}



	public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public Long getSectionId() { return sectionId; }
    public void setSectionId(Long sectionId) { this.sectionId = sectionId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getYtVidLink() { return ytVidLink; }
    public void setYtVidLink(String ytVidLink) { this.ytVidLink = ytVidLink; }

    public MultipartFile getVideo() { return video; }
    public void setVideo(MultipartFile video) { this.video = video; }

    public boolean isRemoveVideo() { return removeVideo; }
    public void setRemoveVideo(boolean removeVideo) { this.removeVideo = removeVideo; }

    public MultipartFile getPdf() { return pdf; }
    public void setPdf(MultipartFile pdf) { this.pdf = pdf; }

    public boolean isRemovePdf() { return removePdf; }
    public void setRemovePdf(boolean removePdf) { this.removePdf = removePdf; }
}