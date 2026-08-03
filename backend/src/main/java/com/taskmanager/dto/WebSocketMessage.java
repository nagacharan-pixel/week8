package com.taskmanager.dto;

import java.time.LocalDateTime;

public class WebSocketMessage {
    private String type;
    private Object payload;
    private String triggeredBy;
    private LocalDateTime timestamp;

    public WebSocketMessage() { this.timestamp = LocalDateTime.now(); }
    public WebSocketMessage(String type, Object payload, String triggeredBy, LocalDateTime timestamp) {
        this.type = type; this.payload = payload; this.triggeredBy = triggeredBy;
        this.timestamp = timestamp != null ? timestamp : LocalDateTime.now();
    }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private String type, triggeredBy;
        private Object payload;
        private LocalDateTime timestamp = LocalDateTime.now();
        public Builder type(String t) { this.type = t; return this; }
        public Builder payload(Object p) { this.payload = p; return this; }
        public Builder triggeredBy(String u) { this.triggeredBy = u; return this; }
        public Builder timestamp(LocalDateTime ts) { this.timestamp = ts; return this; }
        public WebSocketMessage build() { return new WebSocketMessage(type, payload, triggeredBy, timestamp); }
    }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Object getPayload() { return payload; }
    public void setPayload(Object payload) { this.payload = payload; }
    public String getTriggeredBy() { return triggeredBy; }
    public void setTriggeredBy(String triggeredBy) { this.triggeredBy = triggeredBy; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
