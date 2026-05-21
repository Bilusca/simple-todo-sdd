import express from "express";
import path from "path";
import inertia from "inertia-node";
import { renderHtml } from "./views/root.html";
import todoApiRoutes from "./routes/todo.routes";
import webRoutes from "./routes/web.routes";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Serve built assets in production
app.use("/build", express.static(path.resolve(process.cwd(), "public/build")));

// Inertia middleware — must come before web routes
app.use(inertia(renderHtml));

// REST API
app.use("/api/v1", todoApiRoutes);

// Inertia web routes
app.use("/", webRoutes);

export default app;
