import React, { useState, useMemo } from 'react';
import { CheckSquare, ListTodo } from 'lucide-react';
import { Task, FilterType } from '../types/Task';
import { TaskInput } from './TaskInput';
import { TaskItem } from './TaskItem';
import { TaskFilter } from './TaskFilter';

export const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  // Handle adding a new task
  const handleAddTask = (text: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date(),
    };
    setTasks(prev => [newTask, ...prev]); // Add to beginning of array
  };

  // Handle toggling task completion
  const handleToggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Handle deleting a task
  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  // Filter tasks based on current filter
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  // Calculate task counts for filter buttons
  const taskCounts = useMemo(() => ({
    all: tasks.length,
    active: tasks.filter(task => !task.completed).length,
    completed: tasks.filter(task => task.completed).length,
  }), [tasks]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-full">
              <ListTodo size={32} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Task Manager</h1>
          <p className="text-gray-600">Stay organized and get things done</p>
        </div>

        {/* Task Input */}
        <TaskInput onAddTask={handleAddTask} />

        {/* Task Filter */}
        <TaskFilter
          currentFilter={filter}
          onFilterChange={setFilter}
          taskCounts={taskCounts}
        />

        {/* Task List */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <CheckSquare size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {filter === 'completed' && tasks.length > 0
                  ? 'No completed tasks yet'
                  : filter === 'active' && tasks.length > 0
                  ? 'No active tasks'
                  : 'No tasks yet'}
              </h3>
              <p className="text-gray-500">
                {tasks.length === 0
                  ? 'Add your first task to get started!'
                  : 'Try switching to a different filter.'}
              </p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            ))
          )}
        </div>

        {/* Stats */}
        {tasks.length > 0 && (
          <div className="mt-8 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="flex justify-between items-center text-sm text-gray-600">
              <span>Total: {tasks.length} tasks</span>
              <span>
                Progress: {taskCounts.completed}/{tasks.length} completed (
                {Math.round((taskCounts.completed / tasks.length) * 100)}%)
              </span>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${(taskCounts.completed / tasks.length) * 100}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};