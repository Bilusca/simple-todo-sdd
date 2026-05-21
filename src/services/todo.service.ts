import { TodoRepository } from "../repositories/todo.repository";
import { Todo, CreateTodoDTO, UpdateTodoDTO } from "../types/todo";
import { createTodoSchema, updateTodoSchema, toggleCompletedSchema } from "../schemas/todo.schema";

export class TodoService {
  constructor(private readonly repo: TodoRepository) {}

  create(data: unknown): Todo {
    const parsed = createTodoSchema.parse(data);
    return this.repo.create({ ...parsed, title: parsed.title.trim() });
  }

  findAll(): Todo[] {
    return this.repo.findAll();
  }

  findById(id: number): Todo {
    const todo = this.repo.findById(id);
    if (!todo) throw new NotFoundError(`Todo with id ${id} not found`);
    return todo;
  }

  update(id: number, data: unknown): Todo {
    const parsed = updateTodoSchema.parse(data);
    const dto: UpdateTodoDTO = {};
    if (parsed.title !== undefined) dto.title = parsed.title.trim();
    if (parsed.description !== undefined) dto.description = parsed.description;

    const existing = this.repo.findById(id);
    if (!existing) throw new NotFoundError(`Todo with id ${id} not found`);

    const updated = this.repo.update(id, dto);
    if (!updated) throw new NotFoundError(`Todo with id ${id} not found`);
    return updated;
  }

  toggleCompleted(id: number, data: unknown): Todo {
    const parsed = toggleCompletedSchema.parse(data);

    const existing = this.repo.findById(id);
    if (!existing) throw new NotFoundError(`Todo with id ${id} not found`);

    const updated = this.repo.update(id, { completed: parsed.completed });
    if (!updated) throw new NotFoundError(`Todo with id ${id} not found`);
    return updated;
  }

  delete(id: number): void {
    const deleted = this.repo.delete(id);
    if (!deleted) throw new NotFoundError(`Todo with id ${id} not found`);
  }
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}
