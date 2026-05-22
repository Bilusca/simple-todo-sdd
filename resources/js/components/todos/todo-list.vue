<script setup lang="ts">
import { computed } from "vue";
import { z } from "zod";
import type { Todo } from "@/types/todo";
import TodoItem from "@/components/todos/todo-item.vue";
import EmptyState from "@/components/todos/empty-state.vue";
import UiSkeleton from "@/components/ui/skeleton.vue";
import UiAlert from "@/components/ui/alert.vue";

const props = defineProps<{
  todos: Todo[]
  loading?: boolean
  error?: unknown
}>();

const errorMessage = computed(() => {
  if (!props.error) return null;

  const result = z.object({ message: z.string() }).safeParse(props.error);
  if (result.success) return result.data.message;

  const strResult = z.string().safeParse(props.error);
  if (strResult.success) return strResult.data;

  return "Something went wrong loading your todos. Please try again.";
});
</script>

<template>
  <div class="space-y-3">
    <!-- Error state -->
    <UiAlert v-if="errorMessage" variant="destructive">
      {{ errorMessage }}
    </UiAlert>

    <!-- Loading state -->
    <template v-else-if="loading">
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
