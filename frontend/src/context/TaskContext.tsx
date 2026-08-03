import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Task, CreateTaskRequest, UpdateTaskRequest, TaskStatus, TaskStats, WebSocketMessage } from '../types/task';
import { apiService } from '../services/api';
import { webSocketService } from '../services/websocket';
import { useAuth } from './AuthContext';

interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning';
}

interface TaskContextType {
  tasks: Task[];
  stats: TaskStats | null;
  loading: boolean;
  error: string | null;
  wsConnected: boolean;
  toasts: Toast[];
  removeToast: (id: string) => void;
  fetchTasks: (params?: { status?: string; priority?: string; search?: string }) => Promise<void>;
  createTask: (data: CreateTaskRequest) => Promise<Task>;
  updateTask: (id: number, data: UpdateTaskRequest) => Promise<Task>;
  updateTaskStatus: (id: number, status: TaskStatus) => Promise<Task>;
  deleteTask: (id: number) => Promise<void>;
  addComment: (taskId: number, content: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [wsConnected, setWsConnected] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToastNotification = useCallback((message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, [removeToast]);

  const fetchStats = useCallback(async () => {
    try {
      const statsData = await apiService.getTaskStats();
      setStats(statsData);
    } catch (e) {
      console.error('Error fetching task stats:', e);
    }
  }, []);

  const fetchTasks = useCallback(async (params?: { status?: string; priority?: string; search?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.getTasks(params);
      setTasks(res.content);
      await fetchStats();
    } catch (err: any) {
      setError(err.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  }, [fetchStats]);

  const handleWsMessage = useCallback((wsMsg: WebSocketMessage) => {
    if (wsMsg.triggeredBy && user && wsMsg.triggeredBy === user.email) {
      // Message triggered by current user, UI already updated optimistically/locally
      return;
    }

    if (wsMsg.type === 'TASK_CREATED') {
      const newTask: Task = wsMsg.payload;
      setTasks((prev) => [newTask, ...prev.filter((t) => t.id !== newTask.id)]);
      addToastNotification(`New task created by ${wsMsg.triggeredBy}: "${newTask.title}"`, 'info');
      fetchStats();
    } else if (wsMsg.type === 'TASK_UPDATED') {
      const updatedTask: Task = wsMsg.payload;
      setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
      addToastNotification(`Task updated by ${wsMsg.triggeredBy}: "${updatedTask.title}"`, 'info');
      fetchStats();
    } else if (wsMsg.type === 'TASK_DELETED') {
      const deletedId: number = wsMsg.payload;
      setTasks((prev) => prev.filter((t) => t.id !== deletedId));
      addToastNotification(`A task was deleted by ${wsMsg.triggeredBy}`, 'warning');
      fetchStats();
    } else if (wsMsg.type === 'COMMENT_ADDED') {
      fetchTasks();
    }
  }, [user, addToastNotification, fetchStats, fetchTasks]);

  useEffect(() => {
    if (user) {
      fetchTasks();
      webSocketService.connect((connected) => setWsConnected(connected));
      const unsubscribe = webSocketService.subscribe(handleWsMessage);

      return () => {
        unsubscribe();
        webSocketService.disconnect();
      };
    }
  }, [user, fetchTasks, handleWsMessage]);

  const createTask = useCallback(async (data: CreateTaskRequest): Promise<Task> => {
    setLoading(true);
    setError(null);
    try {
      const newTask = await apiService.createTask(data);
      setTasks((prev) => [newTask, ...prev]);
      await fetchStats();
      addToastNotification('Task created successfully!', 'success');
      return newTask;
    } catch (err: any) {
      setError(err.message || 'Failed to create task');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchStats, addToastNotification]);

  const updateTask = useCallback(async (id: number, data: UpdateTaskRequest): Promise<Task> => {
    setError(null);
    try {
      const updated = await apiService.updateTask(id, data);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      await fetchStats();
      addToastNotification('Task updated successfully!', 'success');
      return updated;
    } catch (err: any) {
      setError(err.message || 'Failed to update task');
      throw err;
    }
  }, [fetchStats, addToastNotification]);

  const updateTaskStatus = useCallback(async (id: number, status: TaskStatus): Promise<Task> => {
    // Optimistic UI update
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );

    try {
      const updated = await apiService.updateTaskStatus(id, status);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      await fetchStats();
      return updated;
    } catch (err: any) {
      // Revert if error
      fetchTasks();
      setError(err.message || 'Failed to update status');
      throw err;
    }
  }, [fetchStats, fetchTasks]);

  const deleteTask = useCallback(async (id: number): Promise<void> => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    try {
      await apiService.deleteTask(id);
      await fetchStats();
      addToastNotification('Task deleted', 'warning');
    } catch (err: any) {
      fetchTasks();
      setError(err.message || 'Failed to delete task');
      throw err;
    }
  }, [fetchStats, fetchTasks, addToastNotification]);

  const addComment = useCallback(async (taskId: number, content: string): Promise<void> => {
    try {
      const comment = await apiService.addComment(taskId, content);
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, comments: [comment, ...(t.comments || [])] } : t))
      );
    } catch (err: any) {
      setError(err.message || 'Failed to add comment');
      throw err;
    }
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        loading,
        error,
        wsConnected,
        toasts,
        removeToast,
        fetchTasks,
        createTask,
        updateTask,
        updateTaskStatus,
        deleteTask,
        addComment,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTaskContext must be used within TaskProvider');
  return context;
};
