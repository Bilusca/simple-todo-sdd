<script setup lang="ts">
import type { Todo, CreateTodoPayload } from "@/types/todo";

withDefaults(
  defineProps<{
    initialValues?: Partial<Todo>
    submitLabel: string
  }>(),
  { submitLabel: "Save" }
);

defineEmits<{ submit: [payload: CreateTodoPayload] }>();
</script>

<template>
  <div />
</template>
