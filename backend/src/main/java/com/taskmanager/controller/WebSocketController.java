package com.taskmanager.controller;

import com.taskmanager.dto.WebSocketMessage;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class WebSocketController {

    @MessageMapping("/task.update")
    @SendTo("/topic/tasks")
    public WebSocketMessage handleTaskUpdate(WebSocketMessage message) {
        return message;
    }
}
