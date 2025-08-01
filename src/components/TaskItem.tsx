import React from 'react';
import { Check, X, Clock } from 'lucide-react';
import { Task } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  return (
    <div className="group flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200">
      <button
        onClick={() => onToggle(task.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          task.completed
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
        }`}
      >
        {task.completed && <Check size={14} />}
      </button>
      
      <div className="flex-1 min-w-0">
        <p className={`text-gray-900 transition-all duration-200 ${
          task.completed ? 'line-through text-gray-500' : ''
        }`}>
          {task.text}
        </p>
        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
          <Clock size={12} />
          <span>{task.createdAt.toLocaleDateString()}</span>
        </div>
      </div>
      
      <button
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-100 transition-all duration-200"
      >
        <X size={16} />
      </button>
    </div>
  );
};