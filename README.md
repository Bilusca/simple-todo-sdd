# Todo App — Spec-Driven Design Study

A simple Todo application built as a hands-on study of **Spec-Driven Development (SDD)** — a workflow where a written specification is the single source of truth before any code is written.

---

## What is Spec-Driven Design?

Spec-Driven Design is a development approach where:

1. **The spec comes first.** Requirements, data models, API contracts, validation rules, and component interfaces are all defined in a spec document before implementation starts.
2. **The spec is the source of truth.** Every implementation decision is traceable back to a requirement. Nothing is invented outside of it.
3. **Implementation is incremental.** Features are built one at a time, each verified against the spec before moving on.
4. **Deviations require a decision.** If something in the spec turns out to be wrong or incomplete, the spec is updated first, then the code follows.

This project has two specs:

- [`SPEC.md`](./SPEC.md) — Backend API (REST, SQLite, validation rules, business logic)
- [`specs/frontend/SPEC.md`](./specs/frontend/SPEC.md) — Frontend UI (components, pages, states, NFRs)

---

## Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Server | Express |
| Language | TypeScript (strict) |
| Database | SQLite via better-sqlite3 |
| Validation | Zod |
| Frontend Framework | Vue 3 (Composition API) |
| Routing | InertiaJS |
| Styling | Tailwind CSS v4 |
| UI Primitives | Radix Vue (shadcn-vue style) |
| Build Tool | Vite |
| Tests | Vitest + Supertest |

---

## Project Structure

```
todo-app/
├── SPEC.md                        # Backend spec
├── specs/frontend/SPEC.md         # Frontend spec
├── src/                           # Express API
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── routes/
│   ├── schemas/
│   ├── middleware/
│   ├── db/
│   ├── views/
│   └── types/
├── resources/
│   ├── js/                        # Vue frontend
│   │   ├── app.ts
│   │   ├── pages/todos/
│   │   ├── components/todos/
│   │   ├── components/ui/
│   │   ├── composables/
│   │   ├── layouts/
│   │   ├── types/
│   │   └── lib/
│   └── css/app.css
├── package.json
├── tsconfig.json                  # Backend TS config
├── tsconfig.frontend.json         # Frontend TS config
└── vite.config.ts
```

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm run dev
```

This starts both servers concurrently:

- **Express** → `http://localhost:3000` (app + API)
- **Vite** → `http://localhost:5173` (HMR asset server, not accessed directly)

Open `http://localhost:3000` in your browser.

### Run tests

```bash
npm test
```

### Build for production

```bash
npm run build
```

---

## API

Base URL: `/api/v1`

| Method | Route | Description |
|---|---|---|
| `GET` | `/todos` | List all todos |
| `POST` | `/todos` | Create a todo |
| `GET` | `/todos/:id` | Get a todo |
| `PATCH` | `/todos/:id` | Update a todo |
| `PATCH` | `/todos/:id/completed` | Toggle completion |
| `DELETE` | `/todos/:id` | Delete a todo |

---

## Architecture

The backend follows a clean layered architecture derived directly from the spec:

```
Request → Controller → Service → Repository → SQLite
```

- **Controller** — parses HTTP, maps errors to status codes
- **Service** — business logic and validation (Zod)
- **Repository** — SQL queries, row mapping

The frontend uses InertiaJS to connect Vue pages to Express routes without a separate API layer for navigation. Full-page navigation and form submissions go through Inertia; the REST API under `/api/v1` exists independently.

---

## How the Spec-Driven Workflow Worked in Practice

Each feature followed this cycle:

1. Read the relevant spec section (FR, NFR, data model, component contract)
2. Implement only what the spec describes — nothing more
3. Verify against the spec with a compliance check
4. Fix any gaps found before moving to the next feature

The compliance checks caught real issues: missing error states, wrong HTML nesting breaking accessibility, unused components, inert dark mode CSS, and a protocol mismatch between the Inertia server adapter and client version.

This is the main value of SDD: the spec acts as a checklist that surfaces gaps that are easy to overlook when building incrementally.
