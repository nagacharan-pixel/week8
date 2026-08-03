package com.taskmanager.service;

import com.taskmanager.dto.*;
import com.taskmanager.model.entity.Comment;
import com.taskmanager.model.entity.Task;
import com.taskmanager.model.entity.User;
import com.taskmanager.model.enums.TaskPriority;
import com.taskmanager.model.enums.TaskStatus;
import com.taskmanager.repository.CommentRepository;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;
    private final CommentRepository commentRepository;
    private final AuthService authService;
    private final WebSocketService webSocketService;

    public TaskService(TaskRepository taskRepository,
                       UserRepository userRepository,
                       CommentRepository commentRepository,
                       AuthService authService,
                       WebSocketService webSocketService) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
        this.commentRepository = commentRepository;
        this.authService = authService;
        this.webSocketService = webSocketService;
    }

    @Transactional(readOnly = true)
    public Page<TaskDto> getTasks(String status, String priority, Long assigneeId, String search, Pageable pageable) {
        TaskStatus taskStatus = (status != null && !status.isBlank()) ? TaskStatus.valueOf(status.toUpperCase()) : null;
        TaskPriority taskPriority = (priority != null && !priority.isBlank()) ? TaskPriority.valueOf(priority.toUpperCase()) : null;
        Page<Task> tasks = taskRepository.findWithFilters(taskStatus, taskPriority, assigneeId, search, pageable);
        return tasks.map(this::mapToTaskDto);
    }

    @Transactional(readOnly = true)
    public TaskDto getTaskById(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        return mapToTaskDto(task);
    }

    @Transactional
    public TaskDto createTask(CreateTaskRequest request, User currentUser) {
        User assignee = currentUser;
        if (request.getAssigneeId() != null) {
            assignee = userRepository.findById(request.getAssigneeId())
                    .orElseThrow(() -> new RuntimeException("Assignee user not found"));
        }
        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .status(request.getStatus() != null ? request.getStatus() : TaskStatus.TODO)
                .priority(request.getPriority() != null ? request.getPriority() : TaskPriority.MEDIUM)
                .dueDate(request.getDueDate())
                .creator(currentUser)
                .assignee(assignee)
                .build();
        Task savedTask = taskRepository.save(task);
        TaskDto taskDto = mapToTaskDto(savedTask);
        webSocketService.notifyTaskChange("TASK_CREATED", taskDto, currentUser.getEmail());
        return taskDto;
    }

    @Transactional
    public TaskDto updateTask(Long id, UpdateTaskRequest request, User currentUser) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        if (request.getTitle() != null) task.setTitle(request.getTitle());
        if (request.getDescription() != null) task.setDescription(request.getDescription());
        if (request.getStatus() != null) task.setStatus(request.getStatus());
        if (request.getPriority() != null) task.setPriority(request.getPriority());
        if (request.getDueDate() != null) task.setDueDate(request.getDueDate());
        if (request.getAssigneeId() != null) {
            User assignee = userRepository.findById(request.getAssigneeId())
                    .orElseThrow(() -> new RuntimeException("Assignee user not found"));
            task.setAssignee(assignee);
        }
        Task updatedTask = taskRepository.save(task);
        TaskDto taskDto = mapToTaskDto(updatedTask);
        webSocketService.notifyTaskChange("TASK_UPDATED", taskDto, currentUser.getEmail());
        return taskDto;
    }

    @Transactional
    public TaskDto updateTaskStatus(Long id, TaskStatus status, User currentUser) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        task.setStatus(status);
        Task updatedTask = taskRepository.save(task);
        TaskDto taskDto = mapToTaskDto(updatedTask);
        webSocketService.notifyTaskChange("TASK_UPDATED", taskDto, currentUser.getEmail());
        return taskDto;
    }

    @Transactional
    public void deleteTask(Long id, User currentUser) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        taskRepository.delete(task);
        webSocketService.notifyTaskChange("TASK_DELETED", id, currentUser.getEmail());
    }

    @Transactional
    public CommentDto addComment(Long taskId, String content, User currentUser) {
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + taskId));
        Comment comment = Comment.builder()
                .content(content)
                .task(task)
                .author(currentUser)
                .build();
        Comment savedComment = commentRepository.save(comment);
        CommentDto commentDto = mapToCommentDto(savedComment);
        webSocketService.notifyTaskChange("COMMENT_ADDED", commentDto, currentUser.getEmail());
        return commentDto;
    }

    @Transactional(readOnly = true)
    public TaskStatsDto getTaskStats() {
        List<Task> allTasks = taskRepository.findAll();
        LocalDateTime now = LocalDateTime.now();
        long total = allTasks.size();
        long todo = allTasks.stream().filter(t -> t.getStatus() == TaskStatus.TODO).count();
        long inProgress = allTasks.stream().filter(t -> t.getStatus() == TaskStatus.IN_PROGRESS).count();
        long completed = allTasks.stream().filter(t -> t.getStatus() == TaskStatus.COMPLETED).count();
        long overdue = allTasks.stream().filter(t -> t.getDueDate() != null
                && t.getDueDate().isBefore(now) && t.getStatus() != TaskStatus.COMPLETED).count();
        return TaskStatsDto.builder()
                .totalTasks(total).todoTasks(todo).inProgressTasks(inProgress)
                .completedTasks(completed).overdueTasks(overdue)
                .build();
    }

    public TaskDto mapToTaskDto(Task task) {
        if (task == null) return null;
        List<CommentDto> comments = task.getComments() != null
                ? task.getComments().stream().map(this::mapToCommentDto).collect(Collectors.toList())
                : List.of();
        return TaskDto.builder()
                .id(task.getId()).title(task.getTitle()).description(task.getDescription())
                .status(task.getStatus()).priority(task.getPriority()).dueDate(task.getDueDate())
                .creator(authService.mapToUserDto(task.getCreator()))
                .assignee(authService.mapToUserDto(task.getAssignee()))
                .comments(comments).createdAt(task.getCreatedAt()).updatedAt(task.getUpdatedAt())
                .build();
    }

    private CommentDto mapToCommentDto(Comment comment) {
        if (comment == null) return null;
        return CommentDto.builder()
                .id(comment.getId()).content(comment.getContent())
                .author(authService.mapToUserDto(comment.getAuthor()))
                .createdAt(comment.getCreatedAt()).build();
    }
}
