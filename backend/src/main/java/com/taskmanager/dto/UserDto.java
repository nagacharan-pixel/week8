package com.taskmanager.dto;

import java.time.LocalDateTime;

public class UserDto {
    private Long id;
    private String name;
    private String email;
    private String role;
    private LocalDateTime createdAt;

    public UserDto() {}
    public UserDto(Long id, String name, String email, String role, LocalDateTime createdAt) {
        this.id = id; this.name = name; this.email = email; this.role = role; this.createdAt = createdAt;
    }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private Long id;
        private String name, email, role;
        private LocalDateTime createdAt;
        public Builder id(Long id) { this.id = id; return this; }
        public Builder name(String n) { this.name = n; return this; }
        public Builder email(String e) { this.email = e; return this; }
        public Builder role(String r) { this.role = r; return this; }
        public Builder createdAt(LocalDateTime d) { this.createdAt = d; return this; }
        public UserDto build() { return new UserDto(id, name, email, role, createdAt); }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
