package com.taskmanager.dto;

public class AuthResponse {
    private String accessToken;
    private String refreshToken;
    private String tokenType = "Bearer";
    private UserDto user;

    public AuthResponse() {}
    public AuthResponse(String accessToken, String refreshToken, String tokenType, UserDto user) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.tokenType = tokenType != null ? tokenType : "Bearer";
        this.user = user;
    }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private String accessToken, refreshToken, tokenType = "Bearer";
        private UserDto user;
        public Builder accessToken(String t) { this.accessToken = t; return this; }
        public Builder refreshToken(String t) { this.refreshToken = t; return this; }
        public Builder tokenType(String t) { this.tokenType = t; return this; }
        public Builder user(UserDto u) { this.user = u; return this; }
        public AuthResponse build() { return new AuthResponse(accessToken, refreshToken, tokenType, user); }
    }

    public String getAccessToken() { return accessToken; }
    public void setAccessToken(String accessToken) { this.accessToken = accessToken; }
    public String getRefreshToken() { return refreshToken; }
    public void setRefreshToken(String refreshToken) { this.refreshToken = refreshToken; }
    public String getTokenType() { return tokenType; }
    public void setTokenType(String tokenType) { this.tokenType = tokenType; }
    public UserDto getUser() { return user; }
    public void setUser(UserDto user) { this.user = user; }
}
