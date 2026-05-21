export interface Todo {
  id: number;
  title: string;
  description?: string | null;
  completed: boolean;
  createdAt: string;
}

export interface CreateTodoDTO {
  title: string;
  description?: string;
}

export interface UpdateTodoDTO {
  title?: string;
  description?: string;
  completed?: boolean;
}
