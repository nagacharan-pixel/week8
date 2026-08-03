package com.taskmanager.dto;

import com.taskmanager.model.enums.TaskPriority;
import com.taskmanager.model.enums.TaskStatus;

import java.time.LocalDateTime;
import java.util.List;

public class TaskDto {
    private Long id;
    private String title;
    private String description;
    private TaskStatus status;
    private TaskPriority priority;
    private LocalDateTime dueDate;
    private UserDto creator;
    private UserDto assignee;
    private List<CommentDto> comments;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public TaskDto() {}

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private Long id;
        private String title, description;
        private TaskStatus status;
        private TaskPriority priority;
        private LocalDateTime dueDate, createdAt, updatedAt;
        private UserDto creator, assignee;
        private List<CommentDto> comments;
        public Builder id(Long id) { this.id = id; return this; }
        public Builder title(String t) { this.title = t; return this; }
        public Builder description(String d) { this.description = d; return this; }
        public Builder status(TaskStatus s) { this.status = s; return this; }
        public Builder priority(TaskPriority p) { this.priority = p; return this; }
        public Builder dueDate(LocalDateTime d) { this.dueDate = d; return this; }
        public Builder creator(UserDto c) { this.creator = c; return this; }
        public Builder assignee(UserDto a) { this.assignee = a; return this; }
        public Builder comments(List<CommentDto> c) { this.comments = c; return this; }
        public Builder createdAt(LocalDateTime d) { this.createdAt = d; return this; }
        public Builder updatedAt(LocalDateTime d) { this.updatedAt = d; return this; }
        public TaskDto build() {
            TaskDto t = new TaskDto();
            t.id = id; t.title = title; t.description = description; t.status = status;
            t.priority = priority; t.dueDate = dueDate; t.creator = creator;
            t.assignee = assignee; t.comments = comments; t.createdAt = createdAt; t.updatedAt = updatedAt;
            return t;
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }
    public TaskPriority getPriority() { return priority; }
    public void setPriority(TaskPriority priority) { this.priority = priority; }
    public LocalDateTime getDueDate() { return dueDate; }
    public void setDueDate(LocalDateTime dueDate) { this.dueDate = dueDate; }
    public UserDto getCreator() { return creator; }
    public void setCreator(UserDto creator) { this.creator = creator; }
    public UserDto getAssignee() { return assignee; }
    public void setAssignee(UserDto assignee) { this.assignee = assignee; }
    public List<CommentDto> getComments() { return comments; }
    public void setComments(List<CommentDto> comments) { this.comments = comments; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
