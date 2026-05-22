<script setup lang="ts">
import { ref, watch } from "vue";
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

// FR-FE-004: optimistic local state
const optimisticCompleted = ref(props.todo.completed);
const pending = ref(false);

// Keep in sync when Inertia refreshes the page props
watch(() => props.todo.completed, (val) => {
  optimisticCompleted.value = val;
});

function toggle() {
  if (pending.value) return;

  const next = !optimisticCompleted.value;
  optimisticCompleted.value = next; // optimistic flip
  pending.value = true;

  router.patch(
    `/todos/${props.todo.id}/completed`,
    { completed: next },
    {
      preserveScroll: true,
      onError: () => {
        optimisticCompleted.value = !next; // rollback
      },
      onFinish: () => {
        pending.value = false;
      },
    },
  );
}
</script>

<template>
  <div
    class="flex items-start gap-4 rounded-xl border bg-card p-4 shadow-sm transition-opacity"
    :class="{ 'opacity-60': optimisticCompleted }"
  >
    <UiCheckbox
      :model-value="optimisticCompleted"
      :disabled="pending"
      class="mt-0.5 shrink-0"
      :aria-label="`Mark '${todo.title}' as ${optimisticCompleted ? 'incomplete' : 'complete'}`"
      @update:model-value="toggle"
    />

    <div class="min-w-0 flex-1 space-y-1">
      <p
        class="text-sm font-medium leading-snug"
        :class="{ 'line-through text-muted-foreground': optimisticCompleted }"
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
