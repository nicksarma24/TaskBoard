import { Task, TaskBoard, User } from './types';

const API_BASE = '/api';

interface ApiResponse<T> {
  data?: T;
  error?: string;
}

class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
      console.log('Sending request with token:', this.token.substring(0, 20) + '...');
    } else {
      console.log('No token available for request');
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        console.log('Request failed:', response.status, data);
        return { error: data.error || 'An error occurred' };
      }

      return { data };
    } catch (error) {
      console.log('Network error:', error);
      return { error: 'Network error' };
    }
  }

  // Auth endpoints
  async register(userData: { email: string; password: string; name: string }) {
    return this.request<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials: { email: string; password: string }) {
    return this.request<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  // Board endpoints
  async getBoards() {
    return this.request<TaskBoard[]>('/boards');
  }

  async createBoard(boardData: { name: string; description?: string }) {
    return this.request<TaskBoard>('/boards', {
      method: 'POST',
      body: JSON.stringify(boardData),
    });
  }

  async updateBoard(id: string, boardData: { name?: string; description?: string }) {
    return this.request<TaskBoard>(`/boards/${id}`, {
      method: 'PUT',
      body: JSON.stringify(boardData),
    });
  }

  async deleteBoard(id: string) {
    return this.request<{ message: string }>(`/boards/${id}`, {
      method: 'DELETE',
    });
  }

  // Task endpoints
  async getTasks(boardId: string) {
    return this.request<Task[]>(`/tasks?boardId=${boardId}`);
  }

  async createTask(taskData: { title: string; description?: string; dueDate?: string; boardId: string }) {
    return this.request<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
  }

  async updateTask(id: string, taskData: { title?: string; description?: string; status?: 'pending' | 'completed'; dueDate?: string }) {
    return this.request<Task>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
  }

  async deleteTask(id: string) {
    return this.request<{ message: string }>(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiClient = new ApiClient(); 