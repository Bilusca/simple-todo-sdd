import { useForm, router } from "@inertiajs/vue3";
import type { Todo, CreateTodoPayload, UpdateTodoPayload } from "@/types/todo";

export function useCreateTodo() {
  const form = useForm<CreateTodoPayload>({ title: "", description: "" });

  function submit() {
    form.post("/todos", { preserveScroll: true });
  }

  return { form, submit };
}

export function useUpdateTodo(todo: Todo) {
  const form = useForm<UpdateTodoPayload>({
    title: todo.title,
    description: todo.description ?? "",
  });

  function submit() {
    form.patch(`/todos/${todo.id}`, { preserveScroll: true });
  }

  return { form, submit };
}

export function useToggleTodo(todo: Todo) {
  function toggle() {
    router.patch(
      `/todos/${todo.id}/completed`,
      { completed: !todo.completed },
      { preserveScroll: true }
    );
  }

  return { toggle };
}

export function useDeleteTodo(todo: Todo) {
  function destroy() {
    router.delete(`/todos/${todo.id}`, { preserveScroll: true });
  }

  return { destroy };
}
