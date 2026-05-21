<script setup lang="ts">
import { Link, router } from "@inertiajs/vue3";
import { Pencil } from "lucide-vue-next";
import type { Todo } from "@/types/todo";
import UiCheckbox from "@/components/ui/checkbox.vue";
import UiButton from "@/components/ui/button.vue";

const props = defineProps<{ todo: Todo }>();

const createdAt = new Date(props.todo.createdAt).toLocaleDateString("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

function toggle() {
  router.patch(
    `/todos/${props.todo.id}/completed`,
    { completed: !props.todo.completed },
    { preserveScroll: true },
  );
}
</script>

<template>
  <div class="flex items-start gap-4 rounded-xl border bg-card p-4 shadow-sm transition-opacity"
       :class="{ 'opacity-60': todo.completed }">

    <UiCheckbox
      :model-value="todo.completed"
      class="mt-0.5 shrink-0"
      :aria-label="`Mark '${todo.title}' as ${todo.completed ? 'incomplete' : 'complete'}`"
      @update:model-value="toggle"
    />

    <div class="min-w-0 flex-1 space-y-1">
      <p
        class="text-sm font-medium leading-snug"
        :class="{ 'line-through text-muted-foreground': todo.completed }"
      >
        {{ todo.title }}
      </p>

      <p v-if="todo.description" class="text-sm text-muted-foreground line-clamp-2">
        {{ todo.description }}
      </p>

      <p class="text-xs text-muted-foreground">{{ createdAt }}</p>
    </div>

    <Link :href="`/todos/${todo.id}/edit`">
      <UiButton variant="ghost" size="icon" aria-label="Edit todo">
        <Pencil class="h-4 w-4" />
      </UiButton>
    </Link>
  </div>
</template>
