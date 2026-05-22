<script setup lang="ts">
import { Link } from "@inertiajs/vue3";
import { ChevronLeft } from "lucide-vue-next";
import type { Todo } from "@/types/todo";
import { useUpdateTodo } from "@/composables/use-todo";
import TodoForm from "@/components/todos/todo-form.vue";

const props = defineProps<{ todo: Todo }>();

const { form, submit } = useUpdateTodo(props.todo);
</script>

<template>
  <div class="mx-auto max-w-3xl space-y-6 p-6">
    <div class="flex items-center gap-3">
      <Link href="/todos" class="text-muted-foreground hover:text-foreground transition-colors">
        <ChevronLeft class="h-5 w-5" />
      </Link>
      <h1 class="text-3xl font-bold">Edit todo</h1>
    </div>

    <TodoForm
      :initial-values="todo"
      submit-label="Save changes"
      :errors="form.errors"
      :processing="form.processing"
      @submit="(payload) => {
        form.title = payload.title;
        form.description = payload.description ?? '';
        submit();
      }"
    />
  </div>
</template>
