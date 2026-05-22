import { describe, it, expect, beforeEach, vi } from "vitest";
import request from "supertest";
import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

// Provide an isolated in-memory DB before any app modules are imported
const testDb = new Database(":memory:");
const migration = fs.readFileSync(
  path.resolve(__dirname, "../db/migrations.sql"),
  "utf-8"
);
testDb.exec(migration);

vi.mock("../db/client", () => ({ default: testDb }));

// Import app AFTER mock is registered
const { default: app } = await import("../app");

beforeEach(() => {
  testDb.exec("DELETE FROM todos");
  // Reset AUTOINCREMENT counter so IDs are predictable across tests
  testDb.exec("DELETE FROM sqlite_sequence WHERE name = 'todos'");
});

// --- helpers ---

function createTodo(title = "Buy groceries", description?: string) {
  return request(app)
    .post("/api/v1/todos")
    .send({ title, description });
}

// FR-001 — Create Todo
describe("POST /api/v1/todos", () => {
  it("201 — creates a todo with title and description", async () => {
    const res = await createTodo("Buy groceries", "Milk, eggs, bread");

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      id: expect.any(Number),
      title: "Buy groceries",
      description: "Milk, eggs, bread",
      completed: false,
      createdAt: expect.any(String),
    });
  });

  it("201 — creates a todo without description", async () => {
    const res = await createTodo("Minimal todo");

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Minimal todo");
    expect(res.body.description).toBeNull();
  });

  it("201 — trims title before persistence (BL-003)", async () => {
    const res = await createTodo("  Padded title  ");

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Padded title");
  });

  it("400 — rejects missing title", async () => {
    const res = await request(app).post("/api/v1/todos").send({});

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("400 — rejects empty title", async () => {
    const res = await createTodo("");

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("400 — rejects title longer than 120 characters", async () => {
    const res = await createTodo("a".repeat(121));

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });

  it("400 — rejects description longer than 500 characters", async () => {
    const res = await createTodo("Valid", "x".repeat(501));

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });
});

// FR-002 — List Todos
describe("GET /api/v1/todos", () => {
  it("200 — returns empty array when no todos", async () => {
    const res = await request(app).get("/api/v1/todos");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("200 — returns all todos ordered by createdAt descending", async () => {
    await createTodo("First");
    await new Promise((r) => setTimeout(r, 2));
    await createTodo("Second");
    await new Promise((r) => setTimeout(r, 2));
    await createTodo("Third");

    const res = await request(app).get("/api/v1/todos");

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(3);
    expect(res.body[0].title).toBe("Third");
    expect(res.body[2].title).toBe("First");
  });

  it("200 — each todo has the correct shape", async () => {
    await createTodo("Shape check", "desc");

    const res = await request(app).get("/api/v1/todos");

    expect(res.body[0]).toMatchObject({
      id: expect.any(Number),
      title: "Shape check",
      description: "desc",
      completed: false,
      createdAt: expect.any(String),
    });
  });
});

// FR-003 — Update Todo
describe("PATCH /api/v1/todos/:id", () => {
  it("200 — updates title and description", async () => {
    const created = await createTodo("Old title", "Old desc");
    const id = created.body.id;

    const res = await request(app)
      .patch(`/api/v1/todos/${id}`)
      .send({ title: "New title", description: "New desc" });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe("New title");
    expect(res.body.description).toBe("New desc");
  });

  it("200 — partial update: title only", async () => {
    const created = await createTodo("Original", "Keep this");
    const id = created.body.id;

    const res = await request(app)
      .patch(`/api/v1/todos/${id}`)
      .send({ title: "Updated title" });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe("Updated title");
    expect(res.body.description).toBe("Keep this");
  });

  it("200 — allows editing a completed todo (BL-001)", async () => {
    const created = await createTodo("Done task");
    const id = created.body.id;
    await request(app).patch(`/api/v1/todos/${id}/completed`).send({ completed: true });

    const res = await request(app)
      .patch(`/api/v1/todos/${id}`)
      .send({ title: "Still editable" });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe("Still editable");
  });

  it("404 — returns error for non-existent id", async () => {
    const res = await request(app)
      .patch("/api/v1/todos/9999")
      .send({ title: "Ghost" });

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe("NOT_FOUND");
  });

  it("400 — rejects invalid id format", async () => {
    const res = await request(app)
      .patch("/api/v1/todos/abc")
      .send({ title: "X" });

    expect(res.status).toBe(400);
  });

  it("400 — rejects title longer than 120 characters", async () => {
    const created = await createTodo("Original");
    const id = created.body.id;

    const res = await request(app)
      .patch(`/api/v1/todos/${id}`)
      .send({ title: "a".repeat(121) });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });
});

// FR-004 — Toggle Completion
describe("PATCH /api/v1/todos/:id/completed", () => {
  it("200 — marks todo as completed", async () => {
    const created = await createTodo("Task");
    const id = created.body.id;

    const res = await request(app)
      .patch(`/api/v1/todos/${id}/completed`)
      .send({ completed: true });

    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
  });

  it("200 — marks todo as incomplete", async () => {
    const created = await createTodo("Task");
    const id = created.body.id;
    await request(app).patch(`/api/v1/todos/${id}/completed`).send({ completed: true });

    const res = await request(app)
      .patch(`/api/v1/todos/${id}/completed`)
      .send({ completed: false });

    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(false);
  });

  it("200 — completed status is persisted and visible in list", async () => {
    const created = await createTodo("Persistent task");
    const id = created.body.id;
    await request(app).patch(`/api/v1/todos/${id}/completed`).send({ completed: true });

    const list = await request(app).get("/api/v1/todos");
    const todo = list.body.find((t: { id: number }) => t.id === id);

    expect(todo.completed).toBe(true);
  });

  it("404 — returns error for non-existent id", async () => {
    const res = await request(app)
      .patch("/api/v1/todos/9999/completed")
      .send({ completed: true });

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe("NOT_FOUND");
  });

  it("400 — rejects missing completed field", async () => {
    const created = await createTodo("Task");
    const id = created.body.id;

    const res = await request(app)
      .patch(`/api/v1/todos/${id}/completed`)
      .send({});

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("VALIDATION_ERROR");
  });
});

// FR-005 — Delete Todo
describe("DELETE /api/v1/todos/:id", () => {
  it("200 — deletes an existing todo", async () => {
    const created = await createTodo("To delete");
    const id = created.body.id;

    const res = await request(app).delete(`/api/v1/todos/${id}`);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ success: true });
  });

  it("200 — deleted todo no longer appears in list (BL-002)", async () => {
    const created = await createTodo("Gone");
    const id = created.body.id;
    await request(app).delete(`/api/v1/todos/${id}`);

    const list = await request(app).get("/api/v1/todos");
    const found = list.body.find((t: { id: number }) => t.id === id);

    expect(found).toBeUndefined();
  });

  it("404 — returns error when todo does not exist", async () => {
    const res = await request(app).delete("/api/v1/todos/9999");

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe("NOT_FOUND");
  });

  it("404 — cannot delete the same todo twice (BL-002)", async () => {
    const created = await createTodo("Delete twice");
    const id = created.body.id;
    await request(app).delete(`/api/v1/todos/${id}`);

    const res = await request(app).delete(`/api/v1/todos/${id}`);

    expect(res.status).toBe(404);
  });

  it("400 — rejects invalid id format", async () => {
    const res = await request(app).delete("/api/v1/todos/abc");

    expect(res.status).toBe(400);
  });
});
