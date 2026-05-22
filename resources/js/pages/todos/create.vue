<script setup lang="ts">
import { Link } from "@inertiajs/vue3";
import { useCreateTodo } from "@/composables/use-todo";
import TodoForm from "@/components/todos/todo-form.vue";
import { ChevronLeft } from "lucide-vue-next";

const { form, submit } = useCreateTodo();
</script>

<template>
  <div class="mx-auto max-w-3xl space-y-6 p-6">
    <div class="flex items-center gap-3">
      <Link href="/todos" class="text-muted-foreground hover:text-foreground transition-colors">
        <ChevronLeft class="h-5 w-5" />
      </Link>
      <h1 class="text-3xl font-bold">New todo</h1>
    </div>

    <TodoForm
      submit-label="Create todo"
      :errors="form.errors"
      :processing="form.processing"
      @submit="(payload) => { form.title = payload.title; form.description = payload.description ?? ''; submit(); }"
    />
  </div>
</template>
