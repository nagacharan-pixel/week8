package com.taskmanager.service;

import com.taskmanager.dto.WebSocketMessage;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class WebSocketService {

    private final SimpMessagingTemplate messagingTemplate;

    public WebSocketService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    public void notifyTaskChange(String type, Object payload, String username) {
        WebSocketMessage message = WebSocketMessage.builder()
                .type(type)
                .payload(payload)
                .triggeredBy(username)
                .timestamp(LocalDateTime.now())
                .build();
        messagingTemplate.convertAndSend("/topic/tasks", message);
    }
}
