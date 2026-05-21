import { Request, Response } from "express";
import { ZodError } from "zod";
import { TodoService, NotFoundError } from "../services/todo.service";

export class TodoController {
  constructor(private readonly service: TodoService) {}

  create = (req: Request, res: Response): void => {
    try {
      const todo = this.service.create(req.body);
      res.status(201).json(todo);
    } catch (err) {
      this.handleError(err, res);
    }
  };

  findAll = (_req: Request, res: Response): void => {
    try {
      const todos = this.service.findAll();
      res.json(todos);
    } catch (err) {
      this.handleError(err, res);
    }
  };

  findById = (req: Request, res: Response): void => {
    try {
      const id = this.parseId(req.params.id);
      const todo = this.service.findById(id);
      res.json(todo);
    } catch (err) {
      this.handleError(err, res);
    }
  };

  update = (req: Request, res: Response): void => {
    try {
      const id = this.parseId(req.params.id);
      const todo = this.service.update(id, req.body);
      res.json(todo);
    } catch (err) {
      this.handleError(err, res);
    }
  };

  toggleCompleted = (req: Request, res: Response): void => {
    try {
      const id = this.parseId(req.params.id);
      const todo = this.service.toggleCompleted(id, req.body);
      res.json(todo);
    } catch (err) {
      this.handleError(err, res);
    }
  };

  delete = (req: Request, res: Response): void => {
    try {
      const id = this.parseId(req.params.id);
      this.service.delete(id);
      res.json({ success: true });
    } catch (err) {
      this.handleError(err, res);
    }
  };

  private parseId(param: string): number {
    const id = parseInt(param, 10);
    if (isNaN(id)) throw new InvalidIdError("Invalid ID");
    return id;
  }

  private handleError(err: unknown, res: Response): void {
    if (err instanceof ZodError) {
      res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: err.errors[0]?.message ?? "Validation failed",
        },
      });
      return;
    }
    if (err instanceof NotFoundError) {
      res.status(404).json({
        error: { code: "NOT_FOUND", message: err.message },
      });
      return;
    }
    if (err instanceof InvalidIdError) {
      res.status(400).json({
        error: { code: "INVALID_ID", message: err.message },
      });
      return;
    }
    res.status(500).json({
      error: { code: "INTERNAL_ERROR", message: "Internal server error" },
    });
  }
}

class InvalidIdError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidIdError";
  }
}
