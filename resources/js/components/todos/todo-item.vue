<script setup lang="ts">
import { ref, watch } from "vue";
import { Link, router } from "@inertiajs/vue3";
import { Pencil, Trash2 } from "lucide-vue-next";
import type { Todo } from "@/types/todo";
import UiCard from "@/components/ui/card.vue";
import UiCheckbox from "@/components/ui/checkbox.vue";
import UiButton from "@/components/ui/button.vue";
import UiDialog from "@/components/ui/dialog.vue";

const props = defineProps<{ todo: Todo }>();

const createdAt = new Date(props.todo.createdAt).toLocaleDateString("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

// FR-FE-004: optimistic toggle
const optimisticCompleted = ref(props.todo.completed);
const togglePending = ref(false);

watch(() => props.todo.completed, (val) => {
  optimisticCompleted.value = val;
});

function toggle() {
  if (togglePending.value) return;

  const next = !optimisticCompleted.value;
  optimisticCompleted.value = next;
  togglePending.value = true;

  router.patch(
    `/todos/${props.todo.id}/completed`,
    { completed: next },
    {
      preserveScroll: true,
      onError: () => { optimisticCompleted.value = !next },
      onFinish: () => { togglePending.value = false },
    },
  );
}

// FR-FE-005: optimistic delete with rollback
const confirmOpen = ref(false);
const visible = ref(true);
const deletePending = ref(false);

function confirmDelete() {
  confirmOpen.value = false;
  visible.value = false; // optimistic removal
  deletePending.value = true;

  router.delete(`/todos/${props.todo.id}`, {
    preserveScroll: true,
    onError: () => { visible.value = true }, // rollback
    onFinish: () => { deletePending.value = false },
  });
}
</script>

<template>
  <UiCard
    v-if="visible"
    class="flex items-start gap-4 p-4 transition-opacity"
    :class="{ 'opacity-60': optimisticCompleted }"
  >
    <UiCheckbox
      :model-value="optimisticCompleted"
      :disabled="togglePending"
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

    <div class="flex shrink-0 items-center gap-1">
      <Link
        :href="`/todos/${todo.id}/edit`"
        class="inline-flex h-10 w-10 items-center justify-center rounded-md text-sm transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Edit todo"
      >
        <Pencil class="h-4 w-4" aria-hidden="true" />
      </Link>

      <UiDialog
        v-model:open="confirmOpen"
        title="Delete todo"
        :description="`'${todo.title}' will be permanently deleted and cannot be recovered.`"
      >
        <template #trigger>
          <UiButton
            variant="ghost"
            size="icon"
            :disabled="deletePending"
            aria-label="Delete todo"
            class="text-muted-foreground hover:text-destructive"
            @click="confirmOpen = true"
          >
            <Trash2 class="h-4 w-4" />
          </UiButton>
        </template>

        <div class="flex justify-end gap-3">
          <UiButton variant="outline" @click="confirmOpen = false">Cancel</UiButton>
          <UiButton variant="destructive" @click="confirmDelete">Delete</UiButton>
        </div>
      </UiDialog>
    </div>
  </UiCard>
</template>
