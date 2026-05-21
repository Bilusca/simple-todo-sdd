export interface Todo {
  id: number
  title: string
  description?: string | null
  completed: boolean
  createdAt: string
}

export interface CreateTodoPayload {
  title: string
  description?: string
}

export interface UpdateTodoPayload {
  title?: string
  description?: string
}

export interface TodosPageProps {
  todos: Todo[]
}
