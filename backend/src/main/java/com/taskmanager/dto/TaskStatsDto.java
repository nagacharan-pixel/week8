package com.taskmanager.dto;

public class TaskStatsDto {
    private long totalTasks;
    private long todoTasks;
    private long inProgressTasks;
    private long completedTasks;
    private long overdueTasks;

    public TaskStatsDto() {}
    public TaskStatsDto(long totalTasks, long todoTasks, long inProgressTasks, long completedTasks, long overdueTasks) {
        this.totalTasks = totalTasks; this.todoTasks = todoTasks;
        this.inProgressTasks = inProgressTasks; this.completedTasks = completedTasks; this.overdueTasks = overdueTasks;
    }

    public static Builder builder() { return new Builder(); }
    public static class Builder {
        private long totalTasks, todoTasks, inProgressTasks, completedTasks, overdueTasks;
        public Builder totalTasks(long n) { this.totalTasks = n; return this; }
        public Builder todoTasks(long n) { this.todoTasks = n; return this; }
        public Builder inProgressTasks(long n) { this.inProgressTasks = n; return this; }
        public Builder completedTasks(long n) { this.completedTasks = n; return this; }
        public Builder overdueTasks(long n) { this.overdueTasks = n; return this; }
        public TaskStatsDto build() { return new TaskStatsDto(totalTasks, todoTasks, inProgressTasks, completedTasks, overdueTasks); }
    }

    public long getTotalTasks() { return totalTasks; }
    public void setTotalTasks(long totalTasks) { this.totalTasks = totalTasks; }
    public long getTodoTasks() { return todoTasks; }
    public void setTodoTasks(long todoTasks) { this.todoTasks = todoTasks; }
    public long getInProgressTasks() { return inProgressTasks; }
    public void setInProgressTasks(long inProgressTasks) { this.inProgressTasks = inProgressTasks; }
    public long getCompletedTasks() { return completedTasks; }
    public void setCompletedTasks(long completedTasks) { this.completedTasks = completedTasks; }
    public long getOverdueTasks() { return overdueTasks; }
    public void setOverdueTasks(long overdueTasks) { this.overdueTasks = overdueTasks; }
}
