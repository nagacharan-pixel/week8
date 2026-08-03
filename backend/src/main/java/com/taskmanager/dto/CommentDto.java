package com.taskmanager.dto;

import java.time.LocalDateTime;

public class CommentDto {
    private Long id;
    private String content;
    private UserDto author;
    private LocalDateTime createdAt;

    public CommentDto() {}
    public CommentDto(Long id, String content, UserDto author, LocalDateTime createdAt) {
        this.id = id; this.content = content; this.author = author; this.createdAt = createdAt;
    }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private Long id;
        private String content;
        private UserDto author;
        private LocalDateTime createdAt;
        public Builder id(Long id) { this.id = id; return this; }
        public Builder content(String c) { this.content = c; return this; }
        public Builder author(UserDto a) { this.author = a; return this; }
        public Builder createdAt(LocalDateTime d) { this.createdAt = d; return this; }
        public CommentDto build() { return new CommentDto(id, content, author, createdAt); }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public UserDto getAuthor() { return author; }
    public void setAuthor(UserDto author) { this.author = author; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
