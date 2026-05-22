<script setup lang="ts">
import { Link } from "@inertiajs/vue3";
import type { Todo } from "@/types/todo";
import TodoList from "@/components/todos/todo-list.vue";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-vue-next";

defineProps<{ todos: Todo[] }>();

const buttonClass = cn(
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors",
  "bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
);
</script>

<template>
  <div class="mx-auto max-w-3xl space-y-6 p-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold">Todos</h1>

      <Link href="/todos/create" :class="buttonClass">
        <Plus class="h-4 w-4" aria-hidden="true" />
        New todo
      </Link>
    </div>

    <TodoList :todos="todos" />
  </div>
</template>
