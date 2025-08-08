'use client';

import { useState } from 'react';
import { Task } from '@/lib/types';
import { format, isAfter, isBefore, startOfDay } from 'date-fns';
import { CheckCircle2, Circle, Calendar, Edit3, Trash2, MoreVertical } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onUpdate: (taskId: string, updates: any) => void;
  onDelete: (taskId: string) => void;
}

export default function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');
  const [showMenu, setShowMenu] = useState(false);

  const isOverdue = task.status === 'pending' && 
    task.dueDate && 
    isBefore(new Date(task.dueDate), startOfDay(new Date()));

  const isDueSoon = task.status === 'pending' && 
    task.dueDate && 
    !isOverdue && 
    isBefore(new Date(task.dueDate), new Date(Date.now() + 24 * 60 * 60 * 1000)); // Due within 24 hours

  const handleStatusToggle = () => {
    onUpdate(task.id, { status: task.status === 'pending' ? 'completed' : 'pending' });
  };

  const handleEditSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
      });
      setIsEditing(false);
    }
  };

  const handleEditCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task.id);
    }
  };

  const getDueDateColor = () => {
    if (isOverdue) return 'text-red-600';
    if (isDueSoon) return 'text-yellow-600';
    return 'text-gray-500';
  };

  return (
    <div className={`bg-white border rounded-lg p-4 shadow-sm transition-all ${
      task.status === 'completed' ? 'opacity-75' : ''
    } ${isOverdue ? 'border-red-200 bg-red-50' : ''}`}>
      <div className="flex items-start space-x-3">
        {/* Status Checkbox */}
        <button
          onClick={handleStatusToggle}
          className="flex-shrink-0 mt-1"
        >
          {task.status === 'completed' ? (
            <CheckCircle2 size={20} className="text-green-600" />
          ) : (
            <Circle size={20} className="text-gray-400 hover:text-gray-600" />
          )}
        </button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full px-3 py-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleEditSave();
                  } else if (e.key === 'Escape') {
                    handleEditCancel();
                  }
                }}
              />
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Add description (optional)"
                className="w-full px-3 py-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={2}
              />
              <div className="flex space-x-2">
                <button
                  onClick={handleEditSave}
                  className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                >
                  Save
                </button>
                <button
                  onClick={handleEditCancel}
                  className="px-3 py-1 bg-gray-300 text-gray-700 text-sm rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 className={`text-sm font-medium ${
                task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-900'
              }`}>
                {task.title}
              </h3>
              
              {task.description && (
                <p className={`text-sm mt-1 ${
                  task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-600'
                }`}>
                  {task.description}
                </p>
              )}

              {/* Due Date */}
              {task.dueDate && (
                <div className="flex items-center mt-2">
                  <Calendar size={14} className={`mr-1 ${getDueDateColor()}`} />
                  <span className={`text-xs ${getDueDateColor()}`}>
                    {isOverdue ? 'Overdue' : 'Due'} {format(new Date(task.dueDate), 'MMM d, yyyy')}
                  </span>
                </div>
              )}

              {/* Created Date */}
              <div className="flex items-center mt-1">
                <span className="text-xs text-gray-400">
                  Created {format(new Date(task.createdAt), 'MMM d, yyyy')}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Action Menu */}
        {!isEditing && (
          <div className="relative flex-shrink-0">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1 text-gray-400 hover:text-gray-600 rounded"
            >
              <MoreVertical size={16} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-8 w-32 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                <button
                  onClick={() => {
                    setIsEditing(true);
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <Edit3 size={14} className="mr-2" />
                  Edit
                </button>
                <button
                  onClick={() => {
                    handleDelete();
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={14} className="mr-2" />
                  Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Click outside to close menu */}
      {showMenu && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  );
} 