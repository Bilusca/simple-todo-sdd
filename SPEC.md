# Todo App — Spec-Driven Design Example

## 1. Overview

### Goal
Build a simple Todo API using:

- Node.js
- Express
- TypeScript
- SQLite

The application should allow users to:

- Create todos
- List todos
- Update todos
- Delete todos
- Mark todos as completed

---

# 2. Functional Requirements

## FR-001 — Create Todo

### Description
Users can create a new todo item.

### Input
```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

### Validation Rules
- `title` is required
- `title` must be between 1 and 120 characters
- `description` is optional
- `description` max length: 500 characters

### Success Response
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "completed": false,
  "createdAt": "2026-05-21T19:00:00.000Z"
}
```

### Error Responses

| Code | Meaning |
|---|---|
| 400 | Invalid payload |
| 500 | Internal server error |

---

## FR-002 — List Todos

### Description
Return all todos ordered by creation date descending.

### Success Response
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "completed": false,
    "createdAt": "2026-05-21T19:00:00.000Z"
  }
]
```

---

## FR-003 — Update Todo

### Description
Update an existing todo.

### Input
```json
{
  "title": "Buy groceries and fruits",
  "description": "Milk, eggs, bread, apples"
}
```

### Rules
- Partial updates allowed
- Todo must exist

### Error Responses

| Code | Meaning |
|---|---|
| 404 | Todo not found |
| 400 | Invalid payload |

---

## FR-004 — Toggle Completion

### Description
Mark a todo as completed or incomplete.

### Input
```json
{
  "completed": true
}
```

---

## FR-005 — Delete Todo

### Description
Delete a todo permanently.

### Success Response
```json
{
  "success": true
}
```

### Error Responses

| Code | Meaning |
|---|---|
| 404 | Todo not found |

---

# 3. Non-Functional Requirements

| Requirement | Description |
|---|---|
| NFR-001 | API response time under 200ms locally |
| NFR-002 | Use TypeScript strict mode |
| NFR-003 | SQLite persistence |
| NFR-004 | RESTful API conventions |
| NFR-005 | Input validation required |

---

# 4. Technical Architecture

## Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Server | Express |
| Language | TypeScript |
| Database | SQLite |
| ORM/Driver | better-sqlite3 |
| Validation | Zod |

---

# 5. Project Structure

```txt
todo-app/
├── src/
│   ├── controllers/
│   │   └── todo.controller.ts
│   ├── services/
│   │   └── todo.service.ts
│   ├── repositories/
│   │   └── todo.repository.ts
│   ├── routes/
│   │   └── todo.routes.ts
│   ├── schemas/
│   │   └── todo.schema.ts
│   ├── db/
│   │   ├── client.ts
│   │   └── migrations.sql
│   ├── types/
│   │   └── todo.ts
│   ├── app.ts
│   └── server.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

# 6. Data Model

## Table: todos

| Column | Type | Constraints |
|---|---|---|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT |
| title | TEXT | NOT NULL |
| description | TEXT | NULL |
| completed | INTEGER | DEFAULT 0 |
| created_at | TEXT | NOT NULL |

---

# 7. API Specification

## Base URL

```txt
/api/v1
```

---

## Endpoints

### Create Todo

```http
POST /todos
```

### List Todos

```http
GET /todos
```

### Get Todo by ID

```http
GET /todos/:id
```

### Update Todo

```http
PATCH /todos/:id
```

### Toggle Completion

```http
PATCH /todos/:id/completed
```

### Delete Todo

```http
DELETE /todos/:id
```

---

# 8. Domain Types

## Todo Entity

```ts
export interface Todo {
  id: number;
  title: string;
  description?: string | null;
  completed: boolean;
  createdAt: string;
}
```

---

# 9. Validation Specification

## CreateTodoSchema

```ts
import { z } from "zod";

export const createTodoSchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().max(500).optional()
});
```

---

# 10. Repository Contract

## TodoRepository Interface

```ts
export interface TodoRepository {
  create(data: CreateTodoDTO): Todo;
  findAll(): Todo[];
  findById(id: number): Todo | null;
  update(id: number, data: UpdateTodoDTO): Todo | null;
  delete(id: number): boolean;
}
```

---

# 11. Service Rules

## Business Logic

### Rule BL-001
Completed todos can still be edited.

### Rule BL-002
Deleted todos cannot be recovered.

### Rule BL-003
Titles are trimmed before persistence.

---

# 12. Error Handling

## Standard Error Response

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Title is required"
  }
}
```

---

# 13. Database Migration

## migrations.sql

```sql
CREATE TABLE IF NOT EXISTS todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  completed INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
```

---

# 14. Example Implementation Notes

## Express Route Example

```ts
router.post(
  "/todos",
  todoController.create
);
```

---

## Service Example

```ts
create(data: CreateTodoDTO): Todo {
  const parsed = createTodoSchema.parse(data);

  return this.todoRepository.create({
    ...parsed,
    title: parsed.title.trim()
  });
}
```

---

# 15. Testing Strategy

## Unit Tests
- Service validation
- Repository behavior
- Utility functions

## Integration Tests
- API endpoints
- Database persistence

## Edge Cases
- Empty title
- Invalid ID
- Updating deleted records

---

# 16. Definition of Done

A feature is complete when:

- Specs are implemented
- Validation passes
- Tests pass
- API matches contract
- No TypeScript errors
- Lint passes

---

# 17. Future Enhancements

- Authentication
- User accounts
- Pagination
- Search/filter
- Due dates
- Tags
- Docker support
- OpenAPI/Swagger documentation