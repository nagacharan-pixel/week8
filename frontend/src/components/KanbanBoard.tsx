import React, { useState } from 'react';
import { Task, TaskStatus } from '../types/task';
import { TaskCard } from './TaskCard';
import { Plus, Circle, Clock, CheckCircle2 } from 'lucide-react';

interface KanbanBoardProps {
  tasks: Task[];
  onSelectTask: (task: Task) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: number) => void;
  onStatusChange: (id: number, status: TaskStatus) => void;
  onAddTask: (status?: TaskStatus) => void;
}

const COLUMNS: { id: TaskStatus; title: string; icon: React.ReactNode; color: string; countBg: string }[] = [
  {
    id: 'TODO',
    title: 'To Do',
    icon: <Circle className="w-4 h-4 text-slate-500" />,
    color: 'border-t-slate-400',
    countBg: 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
  },
  {
    id: 'IN_PROGRESS',
    title: 'In Progress',
    icon: <Clock className="w-4 h-4 text-amber-500" />,
    color: 'border-t-amber-500',
    countBg: 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
  },
  {
    id: 'COMPLETED',
    title: 'Completed',
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-500" />,
    color: 'border-t-emerald-500',
    countBg: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
  },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  onSelectTask,
  onEditTask,
  onDeleteTask,
  onStatusChange,
  onAddTask,
}) => {
  const [dragOverColumn, setDragOverColumn] = useState<TaskStatus | null>(null);

  const handleDragOver = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    setDragOverColumn(status);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: React.DragEvent, targetStatus: TaskStatus) => {
    e.preventDefault();
    setDragOverColumn(null);
    const taskIdStr = e.dataTransfer.getData('text/plain');
    if (taskIdStr) {
      const taskId = parseInt(taskIdStr, 10);
      if (!isNaN(taskId)) {
        onStatusChange(taskId, targetStatus);
      }
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {COLUMNS.map((column) => {
        const columnTasks = tasks.filter((t) => t.status === column.id);
        const isDraggingOver = dragOverColumn === column.id;

        return (
          <div
            key={column.id}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.id)}
            className={`flex flex-col rounded-3xl bg-slate-100/70 dark:bg-slate-900/60 p-4 border-2 transition-all duration-200 min-h-[550px] ${
              isDraggingOver
                ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30 ring-2 ring-indigo-500/20'
                : 'border-slate-200/60 dark:border-slate-800/60'
            }`}
          >
            {/* Column Header */}
            <div className={`flex items-center justify-between pb-3 mb-4 border-t-4 ${column.color} pt-2`}>
              <div className="flex items-center space-x-2">
                {column.icon}
                <h2 className="font-bold text-slate-800 dark:text-slate-200 text-base">{column.title}</h2>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${column.countBg}`}>
                  {columnTasks.length}
                </span>
              </div>

              <button
                onClick={() => onAddTask(column.id)}
                className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
                title={`Add task to ${column.title}`}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Task Cards Container */}
            <div className="flex-1 space-y-3 overflow-y-auto max-h-[calc(100vh-280px)] pr-1">
              {columnTasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                  <p className="text-xs text-slate-400 dark:text-slate-500">No tasks in {column.title}</p>
                  <button
                    onClick={() => onAddTask(column.id)}
                    className="mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    + Add Task
                  </button>
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onSelect={onSelectTask}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                    onStatusChange={onStatusChange}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
