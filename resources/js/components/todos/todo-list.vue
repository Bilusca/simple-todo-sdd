<script setup lang="ts">
import type { Todo } from "@/types/todo";
import TodoItem from "@/components/todos/todo-item.vue";
import EmptyState from "@/components/todos/empty-state.vue";
import UiSkeleton from "@/components/ui/skeleton.vue";

defineProps<{
  todos: Todo[]
  loading?: boolean
}>();
</script>

<template>
  <div class="space-y-3">
    <!-- Loading state -->
    <template v-if="loading">
      <UiSkeleton v-for="n in 3" :key="n" class="h-20 w-full" />
    </template>

    <!-- Empty state -->
    <EmptyState v-else-if="todos.length === 0" />

    <!-- List -->
    <template v-else>
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
      />
    </template>
  </div>
</template>
