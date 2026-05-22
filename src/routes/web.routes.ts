import { Router, Request, Response } from "express";
import { TodoService } from "../services/todo.service";
import { SQLiteTodoRepository } from "../repositories/todo.repository";
import { ZodError } from "zod";
import { NotFoundError } from "../services/todo.service";

const repository = new SQLiteTodoRepository();
const service = new TodoService(repository);

const router = Router();

// GET /
router.get("/", (_req, res) => res.redirect("/todos"));

// GET /todos
router.get("/todos", (req: Request, res: Response) => {
  const todos = service.findAll();
  req.Inertia.render({ component: "todos/index", props: { todos } });
});

// GET /todos/create
router.get("/todos/create", (req: Request, res: Response) => {
  req.Inertia.render({ component: "todos/create", props: {} });
});

// POST /todos
router.post("/todos", (req: Request, res: Response) => {
  try {
    service.create(req.body);
    req.Inertia.redirect("/todos");
  } catch (err) {
    if (err instanceof ZodError) {
      res.status(400).json({ error: { code: "VALIDATION_ERROR", message: err.errors[0]?.message } });
      return;
    }
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } });
  }
});

// GET /todos/:id/edit
router.get("/todos/:id/edit", (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    const todo = service.findById(id);
    req.Inertia.render({ component: "todos/edit", props: { todo } });
  } catch (err) {
    if (err instanceof NotFoundError) {
      res.status(404).json({ error: { code: "NOT_FOUND", message: (err as Error).message } });
      return;
    }
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } });
  }
});

// PATCH /todos/:id
router.patch("/todos/:id", (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    service.update(id, req.body);
    req.Inertia.redirect("/todos");
  } catch (err) {
    if (err instanceof NotFoundError) {
      res.status(404).json({ error: { code: "NOT_FOUND", message: (err as Error).message } });
      return;
    }
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } });
  }
});

// PATCH /todos/:id/completed
router.patch("/todos/:id/completed", (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    service.toggleCompleted(id, req.body);
    req.Inertia.redirect("/todos");
  } catch (err) {
    if (err instanceof NotFoundError) {
      res.status(404).json({ error: { code: "NOT_FOUND", message: (err as Error).message } });
      return;
    }
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } });
  }
});

// DELETE /todos/:id
router.delete("/todos/:id", (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    service.delete(id);
    req.Inertia.redirect("/todos");
  } catch (err) {
    if (err instanceof NotFoundError) {
      res.status(404).json({ error: { code: "NOT_FOUND", message: (err as Error).message } });
      return;
    }
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Internal server error" } });
  }
});

export default router;
