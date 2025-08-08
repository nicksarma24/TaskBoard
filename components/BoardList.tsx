'use client';

import { useState } from 'react';
import { TaskBoard } from '@/lib/types';
import { Trash2, Edit3 } from 'lucide-react';

interface BoardListProps {
  boards: TaskBoard[];
  selectedBoard: TaskBoard | null;
  onSelectBoard: (board: TaskBoard) => void;
  onDeleteBoard: (boardId: string) => void;
}

export default function BoardList({ boards, selectedBoard, onSelectBoard, onDeleteBoard }: BoardListProps) {
  const [editingBoard, setEditingBoard] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  const handleEditClick = (board: TaskBoard) => {
    setEditingBoard(board.id);
    setEditName(board.name);
  };

  const handleEditSave = async (boardId: string) => {
    if (editName.trim()) {
      // This would typically call an API to update the board
      // For now, we'll just close the edit mode
      setEditingBoard(null);
      setEditName('');
    }
  };

  const handleEditCancel = () => {
    setEditingBoard(null);
    setEditName('');
  };

  const handleDeleteClick = (boardId: string, boardName: string) => {
    if (window.confirm(`Are you sure you want to delete "${boardName}"? This will also delete all tasks in this board.`)) {
      onDeleteBoard(boardId);
    }
  };

  if (boards.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 text-sm">No boards yet</p>
        <p className="text-gray-400 text-xs mt-1">Create your first board to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {boards.map((board) => (
        <div
          key={board.id}
          className={`group relative p-3 rounded-lg cursor-pointer transition-colors ${
            selectedBoard?.id === board.id
              ? 'bg-blue-50 border border-blue-200'
              : 'hover:bg-gray-50 border border-transparent'
          }`}
          onClick={() => onSelectBoard(board)}
        >
          {editingBoard === board.id ? (
            <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleEditSave(board.id);
                  } else if (e.key === 'Escape') {
                    handleEditCancel();
                  }
                }}
              />
              <button
                onClick={() => handleEditSave(board.id)}
                className="text-green-600 hover:text-green-700"
              >
                ✓
              </button>
              <button
                onClick={handleEditCancel}
                className="text-red-600 hover:text-red-700"
              >
                ✕
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 truncate">
                    {board.name}
                  </h3>
                  {board.description && (
                    <p className="text-xs text-gray-500 truncate mt-1">
                      {board.description}
                    </p>
                  )}
                </div>
                
                {/* Action buttons - only show on hover */}
                <div className="hidden group-hover:flex items-center space-x-1 ml-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditClick(board);
                    }}
                    className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    title="Edit board"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteClick(board.id, board.name);
                    }}
                    className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                    title="Delete board"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
} 