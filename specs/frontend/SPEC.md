# Frontend Spec — Todo App

## Stack

| Layer | Technology |
|---|---|
| Framework | Vue 3 |
| Routing | InertiaJS |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn-vue |
| Language | TypeScript |
| Build Tool | Vite |

---

# 1. Frontend Architecture

## Goals

- Clean component architecture
- Reusable UI components
- Strong typing
- Server-driven routing with InertiaJS
- Minimal frontend state complexity
- Accessible UI
- Responsive design

---

# 2. Frontend Project Structure

```txt
resources/
├── js/
│   ├── app.ts
│   ├── pages/
│   │   ├── todos/
│   │   │   ├── index.vue
│   │   │   ├── create.vue
│   │   │   └── edit.vue
│   ├── components/
│   │   ├── ui/
│   │   ├── todos/
│   │   │   ├── todo-form.vue
│   │   │   ├── todo-item.vue
│   │   │   ├── todo-list.vue
│   │   │   └── empty-state.vue
│   ├── layouts/
│   │   └── app-layout.vue
│   ├── composables/
│   │   └── use-todo.ts
│   ├── types/
│   │   └── todo.ts
│   └── lib/
│       └── utils.ts
├── css/
│   └── app.css
```

---

# 3. Functional Requirements

# FR-FE-001 — List Todos Page

## Description

Display all todos in a responsive list.

## Route

```txt
/todos
```

## UI Requirements

- Show todo title
- Show description
- Show completion state
- Show created date
- Show empty state when no todos exist

## States

| State | Description |
|---|---|
| loading | Skeleton loaders |
| empty | Empty state illustration/message |
| success | Render todo list |
| error | Error alert |

---

# FR-FE-002 — Create Todo Form

## Description

User can create a todo using a form.

## Fields

| Field | Type | Rules |
|---|---|---|
| title | text | required, max 120 |
| description | textarea | optional, max 500 |

## Validation

- Inline validation errors
- Submit button disabled while submitting
- Focus first invalid field

---

# FR-FE-003 — Edit Todo

## Description

User can edit existing todos.

## Rules

- Form prefilled with existing data
- Preserve unsaved state on validation error

---

# FR-FE-004 — Toggle Completion

## Description

User can mark a todo completed.

## UI Behavior

- Optimistic UI update
- Disabled while request pending

---

# FR-FE-005 — Delete Todo

## Description

Delete todo from list.

## UX Requirements

- Confirmation dialog
- Optimistic removal
- Error rollback if failed

---

# 4. Non-Functional Requirements

| Requirement | Description |
|---|---|
| NFR-FE-001 | Mobile-first responsive design |
| NFR-FE-002 | Accessible keyboard navigation |
| NFR-FE-003 | TypeScript strict mode |
| NFR-FE-004 | Reusable components |
| NFR-FE-005 | Dark mode support |
| NFR-FE-006 | Minimal layout shift |

---

# 5. Domain Types

## Todo Type

```ts
export interface Todo {
  id: number
  title: string
  description?: string | null
  completed: boolean
  createdAt: string
}
```

---

# 6. Inertia Page Contracts

## Todos Index Page Props

```ts
interface TodosPageProps {
  todos: Todo[]
}
```

---

# 7. UI Components Specification

# TodoItem Component

## Props

```ts
interface TodoItemProps {
  todo: Todo
}
```

## Responsibilities

- Render todo data
- Toggle completion
- Delete action
- Edit navigation

---

# TodoForm Component

## Props

```ts
interface TodoFormProps {
  initialValues?: Partial<Todo>
  submitLabel: string
}
```

## Emits

```ts
{
  submit: [payload: CreateTodoPayload]
}
```

---

# 8. Tailwind v4 Design Rules

## Layout

- Max width container
- Responsive spacing
- Flex/grid layouts
- Consistent vertical rhythm

## Typography

| Element | Classes |
|---|---|
| Page title | text-3xl font-bold |
| Section title | text-xl font-semibold |
| Body | text-sm text-muted-foreground |

---

# 9. shadcn-vue Components

## Required Components

- Button
- Input
- Textarea
- Checkbox
- Dialog
- Card
- Alert
- Skeleton
- DropdownMenu

---

# 10. Routing Specification

| Method | Route | Page |
|---|---|---|
| GET | /todos | todos/index.vue |
| GET | /todos/create | todos/create.vue |
| GET | /todos/:id/edit | todos/edit.vue |

---

# 11. Inertia Form Example

## Create Todo Form

```ts
const form = useForm({
  title: '',
  description: ''
})

const submit = () => {
  form.post('/todos')
}
```

---

# 12. Page Implementation Example

## pages/todos/index.vue

```vue
<script setup lang="ts">
import AppLayout from '@/layouts/app-layout.vue'
import TodoList from '@/components/todos/todo-list.vue'
import type { Todo } from '@/types/todo'

defineProps<{
  todos: Todo[]
}>()
</script>

<template>
  <AppLayout>
    <div class="mx-auto max-w-3xl space-y-6 p-6">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold">
          Todos
        </h1>

        <Link href="/todos/create">
          Create Todo
        </Link>
      </div>

      <TodoList :todos="todos" />
    </div>
  </AppLayout>
</template>
```

---

# 13. Todo Item Example

## components/todos/todo-item.vue

```vue
<script setup lang="ts">
import type { Todo } from '@/types/todo'

defineProps<{
  todo: Todo
}>()
</script>

<template>
  <div
    class="
      flex items-start justify-between rounded-xl border p-4
    "
  >
    <div class="space-y-1">
      <h3
        :class="[
          'font-medium',
          todo.completed && 'line-through opacity-50'
        ]"
      >
        {{ todo.title }}
      </h3>

      <p class="text-sm text-muted-foreground">
        {{ todo.description }}
      </p>
    </div>
  </div>
</template>
```

---

# 14. Claude Prompt Examples

# Initial Frontend Bootstrap

```txt
Read frontend-spec.md.

Generate:
- Vue 3 setup
- InertiaJS setup
- Tailwind v4 setup
- shadcn-vue setup
- folder structure
- app layout
- TypeScript configuration

Constraints:
- composition API only
- script setup syntax
- strict TypeScript
- clean architecture
```

---

# Generate Todo List Page

```txt
Context:
FR-FE-001 List Todos Page

Task:
Implement:
- pages/todos/index.vue
- todo-list.vue
- todo-item.vue
- empty-state.vue

Constraints:
- use shadcn-vue components
- responsive
- accessible
- Tailwind v4 only
```

---

# Generate Todo Form

```txt
Context:
FR-FE-002 Create Todo Form

Task:
Implement:
- todo-form.vue
- create.vue

Constraints:
- use Inertia useForm
- inline validation
- loading states
- disabled submit during request
```

---

# 15. Recommended Claude Workflow

## Step 1 — Bootstrap

```txt
Read frontend-spec.md and generate the frontend foundation.
```

---

## Step 2 — Design System

```txt
Generate reusable UI wrappers around shadcn-vue components.
```

---

## Step 3 — Feature Implementation

```txt
Implement FR-FE-001 only.
```

---

## Step 4 — Compliance Review

```txt
Review the frontend implementation against frontend-spec.md.

Find:
- missing requirements
- accessibility issues
- responsive issues
- typing problems
- architecture inconsistencies
```

---

# 16. Definition of Done

Frontend feature is complete when:

- Matches spec
- Responsive
- Accessible
- Fully typed
- No console errors
- No hydration issues
- Handles loading/error/empty states
- Uses reusable components
- Passes lint/typecheck

---

# 17. Future Enhancements

- Toast notifications
- Drag-and-drop sorting
- Filters
- Search
- Infinite scroll
- Offline support
- PWA
- Realtime sync
- Animations
- Command palette
- Keyboard shortcuts