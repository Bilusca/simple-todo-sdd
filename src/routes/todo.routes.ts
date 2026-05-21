import { Router } from "express";
import { TodoController } from "../controllers/todo.controller";
import { TodoService } from "../services/todo.service";
import { SQLiteTodoRepository } from "../repositories/todo.repository";

const repository = new SQLiteTodoRepository();
const service = new TodoService(repository);
const controller = new TodoController(service);

const router = Router();

router.post("/todos", controller.create);
router.get("/todos", controller.findAll);
router.get("/todos/:id", controller.findById);
router.patch("/todos/:id", controller.update);
router.patch("/todos/:id/completed", controller.toggleCompleted);
router.delete("/todos/:id", controller.delete);

export default router;
