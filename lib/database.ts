import { User, Task, TaskBoard } from './types';
import fs from 'fs';
import path from 'path';

interface Database {
  users: User[];
  boards: TaskBoard[];
  tasks: Task[];
}

const DB_FILE = path.join(process.cwd(), 'data', 'database.json');

// Ensure data directory exists
const ensureDataDir = () => {
  const dataDir = path.dirname(DB_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
};

// Load database from file
const loadDatabase = (): Database => {
  ensureDataDir();
  
  if (!fs.existsSync(DB_FILE)) {
    const initialData: Database = {
      users: [],
      boards: [],
      tasks: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
    return initialData;
  }
  
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading database:', error);
    return { users: [], boards: [], tasks: [] };
  }
};

// Save database to file
const saveDatabase = (data: Database) => {
  ensureDataDir();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// Database operations
export const db = {
  // User operations
  createUser: (user: User): User => {
    const data = loadDatabase();
    data.users.push(user);
    saveDatabase(data);
    return user;
  },

  findUserByEmail: (email: string): User | undefined => {
    const data = loadDatabase();
    return data.users.find(user => user.email === email);
  },

  findUserById: (id: string): User | undefined => {
    const data = loadDatabase();
    return data.users.find(user => user.id === id);
  },

  // Board operations
  createBoard: (board: TaskBoard): TaskBoard => {
    const data = loadDatabase();
    data.boards.push(board);
    saveDatabase(data);
    return board;
  },

  getBoardsByUserId: (userId: string): TaskBoard[] => {
    const data = loadDatabase();
    return data.boards.filter(board => board.userId === userId);
  },

  getBoardById: (id: string): TaskBoard | undefined => {
    const data = loadDatabase();
    return data.boards.find(board => board.id === id);
  },

  updateBoard: (id: string, updates: Partial<TaskBoard>): TaskBoard | null => {
    const data = loadDatabase();
    const boardIndex = data.boards.findIndex(board => board.id === id);
    
    if (boardIndex === -1) return null;
    
    data.boards[boardIndex] = {
      ...data.boards[boardIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    saveDatabase(data);
    return data.boards[boardIndex];
  },

  deleteBoard: (id: string): boolean => {
    const data = loadDatabase();
    const boardIndex = data.boards.findIndex(board => board.id === id);
    
    if (boardIndex === -1) return false;
    
    data.boards.splice(boardIndex, 1);
    // Also delete all tasks in this board
    data.tasks = data.tasks.filter(task => task.boardId !== id);
    
    saveDatabase(data);
    return true;
  },

  // Task operations
  createTask: (task: Task): Task => {
    const data = loadDatabase();
    data.tasks.push(task);
    saveDatabase(data);
    return task;
  },

  getTasksByBoardId: (boardId: string): Task[] => {
    const data = loadDatabase();
    return data.tasks.filter(task => task.boardId === boardId);
  },

  getTaskById: (id: string): Task | undefined => {
    const data = loadDatabase();
    return data.tasks.find(task => task.id === id);
  },

  updateTask: (id: string, updates: Partial<Task>): Task | null => {
    const data = loadDatabase();
    const taskIndex = data.tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) return null;
    
    data.tasks[taskIndex] = {
      ...data.tasks[taskIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    
    saveDatabase(data);
    return data.tasks[taskIndex];
  },

  deleteTask: (id: string): boolean => {
    const data = loadDatabase();
    const taskIndex = data.tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) return false;
    
    data.tasks.splice(taskIndex, 1);
    saveDatabase(data);
    return true;
  },

  // Authorization helpers
  isBoardOwner: (boardId: string, userId: string): boolean => {
    const board = db.getBoardById(boardId);
    return board?.userId === userId;
  },

  isTaskOwner: (taskId: string, userId: string): boolean => {
    const task = db.getTaskById(taskId);
    return task?.userId === userId;
  }
}; 