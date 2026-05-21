import { describe, it, expect, vi, beforeEach } from "vitest";
import { TodoService, NotFoundError } from "../services/todo.service";
import { TodoRepository } from "../repositories/todo.repository";
import { Todo } from "../types/todo";

function makeTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: 1,
    title: "Buy groceries",
    description: "Milk, eggs, bread",
    completed: false,
    createdAt: "2026-05-21T19:00:00.000Z",
    ...overrides,
  };
}

function makeRepo(overrides: Partial<TodoRepository> = {}): TodoRepository {
  return {
    create: vi.fn(),
    findAll: vi.fn(),
    findById: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    ...overrides,
  };
}

// FR-001 — Create Todo
describe("TodoService.create", () => {
  it("creates a todo and trims the title (BL-003)", () => {
    const todo = makeTodo({ title: "Buy groceries" });
    const repo = makeRepo({ create: vi.fn().mockReturnValue(todo) });
    const service = new TodoService(repo);

    const result = service.create({ title: "  Buy groceries  ", description: "Milk, eggs, bread" });

    expect(repo.create).toHaveBeenCalledWith({
      title: "Buy groceries",
      description: "Milk, eggs, bread",
    });
    expect(result).toEqual(todo);
  });

  it("creates a todo without description", () => {
    const todo = makeTodo({ description: undefined });
    const repo = makeRepo({ create: vi.fn().mockReturnValue(todo) });
    const service = new TodoService(repo);

    service.create({ title: "No description" });

    expect(repo.create).toHaveBeenCalledWith({ title: "No description" });
  });

  it("throws ZodError when title is empty", () => {
    const repo = makeRepo();
    const service = new TodoService(repo);

    expect(() => service.create({ title: "" })).toThrow();
    expect(repo.create).not.toHaveBeenCalled();
  });

  it("throws ZodError when title exceeds 120 characters", () => {
    const repo = makeRepo();
    const service = new TodoService(repo);

    expect(() => service.create({ title: "a".repeat(121) })).toThrow();
  });

  it("throws ZodError when description exceeds 500 characters", () => {
    const repo = makeRepo();
    const service = new TodoService(repo);

    expect(() =>
      service.create({ title: "Valid", description: "x".repeat(501) })
    ).toThrow();
  });

  it("throws ZodError when title is missing", () => {
    const repo = makeRepo();
    const service = new TodoService(repo);

    expect(() => service.create({})).toThrow();
  });
});

// FR-002 — List Todos
describe("TodoService.findAll", () => {
  it("returns all todos from the repository", () => {
    const todos = [makeTodo({ id: 2 }), makeTodo({ id: 1 })];
    const repo = makeRepo({ findAll: vi.fn().mockReturnValue(todos) });
    const service = new TodoService(repo);

    const result = service.findAll();

    expect(result).toEqual(todos);
    expect(repo.findAll).toHaveBeenCalledOnce();
  });

  it("returns empty array when no todos exist", () => {
    const repo = makeRepo({ findAll: vi.fn().mockReturnValue([]) });
    const service = new TodoService(repo);

    expect(service.findAll()).toEqual([]);
  });
});

// FR-003 — Update Todo
describe("TodoService.update", () => {
  it("updates title and description, trimming the title (BL-003)", () => {
    const existing = makeTodo();
    const updated = makeTodo({ title: "Buy groceries and fruits" });
    const repo = makeRepo({
      findById: vi.fn().mockReturnValue(existing),
      update: vi.fn().mockReturnValue(updated),
    });
    const service = new TodoService(repo);

    const result = service.update(1, {
      title: "  Buy groceries and fruits  ",
      description: "Milk, eggs, bread, apples",
    });

    expect(repo.update).toHaveBeenCalledWith(1, {
      title: "Buy groceries and fruits",
      description: "Milk, eggs, bread, apples",
    });
    expect(result).toEqual(updated);
  });

  it("supports partial updates — title only", () => {
    const existing = makeTodo();
    const updated = makeTodo({ title: "New title" });
    const repo = makeRepo({
      findById: vi.fn().mockReturnValue(existing),
      update: vi.fn().mockReturnValue(updated),
    });
    const service = new TodoService(repo);

    service.update(1, { title: "New title" });

    expect(repo.update).toHaveBeenCalledWith(1, { title: "New title" });
  });

  it("throws NotFoundError when todo does not exist", () => {
    const repo = makeRepo({ findById: vi.fn().mockReturnValue(null) });
    const service = new TodoService(repo);

    expect(() => service.update(99, { title: "X" })).toThrow(NotFoundError);
    expect(repo.update).not.toHaveBeenCalled();
  });

  it("throws ZodError when title exceeds 120 characters", () => {
    const repo = makeRepo({ findById: vi.fn().mockReturnValue(makeTodo()) });
    const service = new TodoService(repo);

    expect(() => service.update(1, { title: "a".repeat(121) })).toThrow();
  });

  it("allows updating a completed todo (BL-001)", () => {
    const existing = makeTodo({ completed: true });
    const updated = makeTodo({ completed: true, title: "Updated" });
    const repo = makeRepo({
      findById: vi.fn().mockReturnValue(existing),
      update: vi.fn().mockReturnValue(updated),
    });
    const service = new TodoService(repo);

    const result = service.update(1, { title: "Updated" });

    expect(result.title).toBe("Updated");
  });
});

// FR-004 — Toggle Completion
describe("TodoService.toggleCompleted", () => {
  it("marks a todo as completed", () => {
    const existing = makeTodo({ completed: false });
    const updated = makeTodo({ completed: true });
    const repo = makeRepo({
      findById: vi.fn().mockReturnValue(existing),
      update: vi.fn().mockReturnValue(updated),
    });
    const service = new TodoService(repo);

    const result = service.toggleCompleted(1, { completed: true });

    expect(repo.update).toHaveBeenCalledWith(1, { completed: true });
    expect(result.completed).toBe(true);
  });

  it("marks a todo as incomplete", () => {
    const existing = makeTodo({ completed: true });
    const updated = makeTodo({ completed: false });
    const repo = makeRepo({
      findById: vi.fn().mockReturnValue(existing),
      update: vi.fn().mockReturnValue(updated),
    });
    const service = new TodoService(repo);

    const result = service.toggleCompleted(1, { completed: false });

    expect(result.completed).toBe(false);
  });

  it("throws NotFoundError when todo does not exist", () => {
    const repo = makeRepo({ findById: vi.fn().mockReturnValue(null) });
    const service = new TodoService(repo);

    expect(() => service.toggleCompleted(99, { completed: true })).toThrow(NotFoundError);
  });

  it("throws ZodError when completed field is missing", () => {
    const repo = makeRepo({ findById: vi.fn().mockReturnValue(makeTodo()) });
    const service = new TodoService(repo);

    expect(() => service.toggleCompleted(1, {})).toThrow();
  });
});

// FR-005 — Delete Todo
describe("TodoService.delete", () => {
  it("deletes an existing todo", () => {
    const repo = makeRepo({ delete: vi.fn().mockReturnValue(true) });
    const service = new TodoService(repo);

    expect(() => service.delete(1)).not.toThrow();
    expect(repo.delete).toHaveBeenCalledWith(1);
  });

  it("throws NotFoundError when todo does not exist (BL-002)", () => {
    const repo = makeRepo({ delete: vi.fn().mockReturnValue(false) });
    const service = new TodoService(repo);

    expect(() => service.delete(99)).toThrow(NotFoundError);
  });
});
