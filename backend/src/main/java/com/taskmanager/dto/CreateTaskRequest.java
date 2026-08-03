package com.taskmanager.dto;

import com.taskmanager.model.enums.TaskPriority;
import com.taskmanager.model.enums.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public class CreateTaskRequest {

    @NotBlank(message = "Title is required")
    @Size(min = 2, max = 150, message = "Title must be between 2 and 150 characters")
    private String title;

    private String description;
    private TaskStatus status = TaskStatus.TODO;
    private TaskPriority priority = TaskPriority.MEDIUM;
    private LocalDateTime dueDate;
    private Long assigneeId;

    public CreateTaskRequest() {}

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private String title, description;
        private TaskStatus status = TaskStatus.TODO;
        private TaskPriority priority = TaskPriority.MEDIUM;
        private LocalDateTime dueDate;
        private Long assigneeId;
        public Builder title(String t) { this.title = t; return this; }
        public Builder description(String d) { this.description = d; return this; }
        public Builder status(TaskStatus s) { this.status = s; return this; }
        public Builder priority(TaskPriority p) { this.priority = p; return this; }
        public Builder dueDate(LocalDateTime d) { this.dueDate = d; return this; }
        public Builder assigneeId(Long a) { this.assigneeId = a; return this; }
        public CreateTaskRequest build() {
            CreateTaskRequest r = new CreateTaskRequest();
            r.title = title; r.description = description; r.status = status;
            r.priority = priority; r.dueDate = dueDate; r.assigneeId = assigneeId;
            return r;
        }
    }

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
    public Long getAssigneeId() { return assigneeId; }
    public void setAssigneeId(Long assigneeId) { this.assigneeId = assigneeId; }
}
