package com.taskmanager.config;

import com.taskmanager.model.entity.Task;
import com.taskmanager.model.entity.User;
import com.taskmanager.model.enums.TaskPriority;
import com.taskmanager.model.enums.TaskStatus;
import com.taskmanager.model.enums.UserRole;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final TaskRepository taskRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           TaskRepository taskRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.taskRepository = taskRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            User demoUser = User.builder()
                    .name("John Doe")
                    .email("user@example.com")
                    .password(passwordEncoder.encode("password123"))
                    .role(UserRole.ROLE_USER)
                    .build();

            User sarahUser = User.builder()
                    .name("Sarah Smith")
                    .email("sarah@example.com")
                    .password(passwordEncoder.encode("password123"))
                    .role(UserRole.ROLE_USER)
                    .build();

            userRepository.save(demoUser);
            userRepository.save(sarahUser);

            taskRepository.save(Task.builder()
                    .title("Fix authentication token refresh bug")
                    .description("Resolve 401 interceptor loop in React Axios service")
                    .status(TaskStatus.TODO).priority(TaskPriority.HIGH)
                    .dueDate(LocalDateTime.now().plusDays(2))
                    .creator(demoUser).assignee(demoUser).build());

            taskRepository.save(Task.builder()
                    .title("Update REST API documentation")
                    .description("Generate OpenAPI 3.0 specs for Task and Auth endpoints")
                    .status(TaskStatus.IN_PROGRESS).priority(TaskPriority.MEDIUM)
                    .dueDate(LocalDateTime.now().plusDays(5))
                    .creator(demoUser).assignee(sarahUser).build());

            taskRepository.save(Task.builder()
                    .title("Design responsive Kanban Dashboard")
                    .description("Build glassmorphism UI cards with dark mode toggle")
                    .status(TaskStatus.COMPLETED).priority(TaskPriority.URGENT)
                    .dueDate(LocalDateTime.now().minusDays(1))
                    .creator(sarahUser).assignee(demoUser).build());

            taskRepository.save(Task.builder()
                    .title("Configure Docker Compose deployment")
                    .description("Set up multi-stage container builds for frontend and backend")
                    .status(TaskStatus.TODO).priority(TaskPriority.LOW)
                    .dueDate(LocalDateTime.now().plusDays(7))
                    .creator(demoUser).assignee(sarahUser).build());
        }
    }
}
