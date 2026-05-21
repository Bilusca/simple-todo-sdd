import db from "../db/client";
import { Todo, CreateTodoDTO, UpdateTodoDTO } from "../types/todo";

interface TodoRow {
  id: number;
  title: string;
  description: string | null;
  completed: number;
  created_at: string;
}

function rowToTodo(row: TodoRow): Todo {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    completed: row.completed === 1,
    createdAt: row.created_at,
  };
}

export interface TodoRepository {
  create(data: CreateTodoDTO): Todo;
  findAll(): Todo[];
  findById(id: number): Todo | null;
  update(id: number, data: UpdateTodoDTO): Todo | null;
  delete(id: number): boolean;
}

export class SQLiteTodoRepository implements TodoRepository {
  create(data: CreateTodoDTO): Todo {
    const row = db
      .prepare(
        "INSERT INTO todos (title, description, completed, created_at) VALUES (?, ?, 0, ?) RETURNING *"
      )
      .get(data.title, data.description ?? null, new Date().toISOString()) as TodoRow;
    return rowToTodo(row);
  }

  findAll(): Todo[] {
    const rows = db
      .prepare("SELECT * FROM todos ORDER BY created_at DESC")
      .all() as TodoRow[];
    return rows.map(rowToTodo);
  }

  findById(id: number): Todo | null {
    const row = db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .get(id) as TodoRow | undefined;
    return row ? rowToTodo(row) : null;
  }

  update(id: number, data: UpdateTodoDTO): Todo | null {
    const fields: string[] = [];
    const values: unknown[] = [];

    if (data.title !== undefined) {
      fields.push("title = ?");
      values.push(data.title);
    }
    if (data.description !== undefined) {
      fields.push("description = ?");
      values.push(data.description);
    }
    if (data.completed !== undefined) {
      fields.push("completed = ?");
      values.push(data.completed ? 1 : 0);
    }

    if (fields.length === 0) return this.findById(id);

    values.push(id);

    const row = db
      .prepare(`UPDATE todos SET ${fields.join(", ")} WHERE id = ? RETURNING *`)
      .bind(...values)
      .get() as TodoRow | undefined;

    return row ? rowToTodo(row) : null;
  }

  delete(id: number): boolean {
    const result = db.prepare("DELETE FROM todos WHERE id = ?").run(id);
    return result.changes > 0;
  }
}
