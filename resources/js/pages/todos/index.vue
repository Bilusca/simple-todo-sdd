<script setup lang="ts">
import { Link } from "@inertiajs/vue3";
import type { Todo } from "@/types/todo";
import TodoList from "@/components/todos/todo-list.vue";
import UiButton from "@/components/ui/button.vue";
import { Plus } from "lucide-vue-next";

defineProps<{ todos: Todo[] }>();
</script>

<template>
  <div class="mx-auto max-w-3xl space-y-6 p-6">
    <div class="flex items-center justify-between">
      <h1 class="text-3xl font-bold">Todos</h1>

      <Link href="/todos/create">
        <UiButton>
          <Plus class="h-4 w-4" />
          New todo
        </UiButton>
      </Link>
    </div>

    <TodoList :todos="todos" />
  </div>
</template>
