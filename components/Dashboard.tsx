'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { apiClient } from '@/lib/api';
import { TaskBoard, Task } from '@/lib/types';
import BoardList from './BoardList';
import TaskBoardView from './TaskBoardView';
import CreateBoardModal from './CreateBoardModal';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [boards, setBoards] = useState<TaskBoard[]>([]);
  const [selectedBoard, setSelectedBoard] = useState<TaskBoard | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateBoard, setShowCreateBoard] = useState(false);

  useEffect(() => {
    loadBoards();
  }, []);

  useEffect(() => {
    if (selectedBoard) {
      loadTasks(selectedBoard.id);
    }
  }, [selectedBoard]);

  const loadBoards = async () => {
    try {
      const response = await apiClient.getBoards();
      if (response.error) {
        toast.error(response.error);
        return;
      }
      if (response.data) {
        setBoards(response.data);
        if (response.data.length > 0 && !selectedBoard) {
          setSelectedBoard(response.data[0]);
        }
      }
    } catch (error) {
      toast.error('Failed to load boards');
    } finally {
      setIsLoading(false);
    }
  };

  const loadTasks = async (boardId: string) => {
    try {
      const response = await apiClient.getTasks(boardId);
      if (response.error) {
        toast.error(response.error);
        return;
      }
      if (response.data) {
        setTasks(response.data);
      }
    } catch (error) {
      toast.error('Failed to load tasks');
    }
  };

  const handleCreateBoard = async (boardData: { name: string; description?: string }) => {
    try {
      const response = await apiClient.createBoard(boardData);
      if (response.error) {
        toast.error(response.error);
        return;
      }
      if (response.data) {
        setBoards([...boards, response.data]);
        setSelectedBoard(response.data);
        setShowCreateBoard(false);
        toast.success('Board created successfully!');
      }
    } catch (error) {
      toast.error('Failed to create board');
    }
  };

  const handleDeleteBoard = async (boardId: string) => {
    try {
      const response = await apiClient.deleteBoard(boardId);
      if (response.error) {
        toast.error(response.error);
        return;
      }
      
      const updatedBoards = boards.filter(board => board.id !== boardId);
      setBoards(updatedBoards);
      
      if (selectedBoard?.id === boardId) {
        setSelectedBoard(updatedBoards.length > 0 ? updatedBoards[0] : null);
        setTasks([]);
      }
      
      toast.success('Board deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete board');
    }
  };

  const handleCreateTask = async (taskData: { title: string; description?: string; dueDate?: string }) => {
    if (!selectedBoard) return;
    
    try {
      const response = await apiClient.createTask({
        ...taskData,
        boardId: selectedBoard.id,
      });
      if (response.error) {
        toast.error(response.error);
        return;
      }
      if (response.data) {
        setTasks([...tasks, response.data]);
        toast.success('Task created successfully!');
      }
    } catch (error) {
      toast.error('Failed to create task');
    }
  };

  const handleUpdateTask = async (taskId: string, updates: any) => {
    try {
      const response = await apiClient.updateTask(taskId, updates);
      if (response.error) {
        toast.error(response.error);
        return;
      }
      if (response.data) {
        setTasks(tasks.map(task => 
          task.id === taskId ? response.data! : task
        ));
        toast.success('Task updated successfully!');
      }
    } catch (error) {
      toast.error('Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      const response = await apiClient.deleteTask(taskId);
      if (response.error) {
        toast.error(response.error);
        return;
      }
      
      setTasks(tasks.filter(task => task.id !== taskId));
      toast.success('Task deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">TaskBoards</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
              <button
                onClick={logout}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Boards</h2>
                <button
                  onClick={() => setShowCreateBoard(true)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
              
              <BoardList
                boards={boards}
                selectedBoard={selectedBoard}
                onSelectBoard={setSelectedBoard}
                onDeleteBoard={handleDeleteBoard}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {selectedBoard ? (
              <TaskBoardView
                board={selectedBoard}
                tasks={tasks}
                onCreateTask={handleCreateTask}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
              />
            ) : (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Board Selected</h3>
                <p className="text-gray-600 mb-4">Create a board to get started with your tasks.</p>
                <button
                  onClick={() => setShowCreateBoard(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Create Your First Board
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Board Modal */}
      {showCreateBoard && (
        <CreateBoardModal
          onClose={() => setShowCreateBoard(false)}
          onSubmit={handleCreateBoard}
        />
      )}
    </div>
  );
} 