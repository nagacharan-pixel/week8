import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { KanbanBoard } from '../components/KanbanBoard';
import { TaskFormModal } from '../components/TaskFormModal';
import { TaskDetailModal } from '../components/TaskDetailModal';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { useTasks } from '../hooks/useTasks';
import { Task, TaskStatus, CreateTaskRequest, UpdateTaskRequest } from '../types/task';
import { Plus, Search, Filter, Layers, CheckCircle2, Clock, AlertTriangle, Bell, X } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const {
    tasks,
    stats,
    loading,
    error,
    toasts,
    removeToast,
    fetchTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
    addComment,
  } = useTasks();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<string>('');
  
  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultTaskStatus, setDefaultTaskStatus] = useState<TaskStatus>('TODO');
  
  const [selectedDetailTask, setSelectedDetailTask] = useState<Task | null>(null);

  // Debounced search / filter update
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks({
        search: searchQuery || undefined,
        priority: selectedPriority || undefined,
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, selectedPriority, fetchTasks]);

  const handleOpenCreateModal = (status?: TaskStatus) => {
    setEditingTask(null);
    setDefaultTaskStatus(status || 'TODO');
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (data: CreateTaskRequest | UpdateTaskRequest) => {
    if (editingTask) {
      await updateTask(editingTask.id, data as UpdateTaskRequest);
    } else {
      await createTask(data as CreateTaskRequest);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Top Workspace Banner & Stats Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          
          {/* Welcome Card */}
          <div className="lg:col-span-1 p-6 rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white shadow-xl shadow-indigo-500/15 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur-md">
                Kanban Workspace
              </span>
              <h2 className="text-xl font-extrabold mt-3 leading-snug">Project Overview</h2>
              <p className="text-xs text-indigo-100/80 mt-1">Manage and sync team tasks in real-time.</p>
            </div>
            <button
              onClick={() => handleOpenCreateModal()}
              className="mt-6 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-2xl bg-white text-indigo-700 font-bold text-xs hover:bg-indigo-50 transition-colors shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Task</span>
            </button>
          </div>

          {/* Metric Cards Grid */}
          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            <div className="glass-card rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold">Total Tasks</span>
                <Layers className="w-4 h-4 text-indigo-500" />
              </div>
              <p className="text-3xl font-extrabold text-slate-800 dark:text-slate-100 mt-2">
                {stats?.totalTasks || tasks.length}
              </p>
            </div>

            <div className="glass-card rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold">In Progress</span>
                <Clock className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-3xl font-extrabold text-amber-600 dark:text-amber-400 mt-2">
                {stats?.inProgressTasks ?? tasks.filter((t) => t.status === 'IN_PROGRESS').length}
              </p>
            </div>

            <div className="glass-card rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold">Completed</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-2">
                {stats?.completedTasks ?? tasks.filter((t) => t.status === 'COMPLETED').length}
              </p>
            </div>

            <div className="glass-card rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-semibold">Overdue</span>
                <AlertTriangle className="w-4 h-4 text-rose-500" />
              </div>
              <p className="text-3xl font-extrabold text-rose-600 dark:text-rose-400 mt-2">
                {stats?.overdueTasks ?? 0}
              </p>
            </div>

          </div>

        </div>

        {/* Toolbar (Search & Filters) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-3xl glass-card border border-slate-200/80 dark:border-slate-800/80">
          
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks by title or content..."
              className="w-full pl-10 pr-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Priority Filter */}
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-semibold">
              <Filter className="w-3.5 h-3.5" />
              <span>Priority:</span>
            </div>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 text-slate-800 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Priorities</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="URGENT">Urgent</option>
            </select>
          </div>

        </div>

        {/* Main Content Area */}
        {loading && tasks.length === 0 ? (
          <LoadingSkeleton />
        ) : (
          <KanbanBoard
            tasks={tasks}
            onSelectTask={(task) => setSelectedDetailTask(task)}
            onEditTask={handleOpenEditModal}
            onDeleteTask={deleteTask}
            onStatusChange={updateTaskStatus}
            onAddTask={handleOpenCreateModal}
          />
        )}

      </main>

      {/* Real-time WebSocket Toasts Container */}
      <div className="fixed bottom-5 right-5 z-50 space-y-2 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-3.5 rounded-2xl shadow-xl border text-xs font-semibold backdrop-blur-md animate-in slide-in-from-bottom-2 ${
              toast.type === 'warning'
                ? 'bg-rose-900/90 border-rose-700 text-rose-100'
                : toast.type === 'success'
                ? 'bg-emerald-900/90 border-emerald-700 text-emerald-100'
                : 'bg-indigo-900/90 border-indigo-700 text-indigo-100'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Bell className="w-4 h-4 shrink-0 animate-bounce" />
              <span>{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-3 p-1 hover:opacity-75"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Form Modal (Create / Edit) */}
      <TaskFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialTask={editingTask}
        defaultStatus={defaultTaskStatus}
      />

      {/* Task Detail Modal */}
      <TaskDetailModal
        task={selectedDetailTask}
        isOpen={!!selectedDetailTask}
        onClose={() => setSelectedDetailTask(null)}
        onAddComment={addComment}
        onStatusChange={updateTaskStatus}
      />

    </div>
  );
};
