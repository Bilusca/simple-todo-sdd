<script setup lang="ts">
import { ref, watch, nextTick } from "vue";
import { cn } from "@/lib/utils";
import type { Todo, CreateTodoPayload } from "@/types/todo";
import UiButton from "@/components/ui/button.vue";

const props = withDefaults(
  defineProps<{
    initialValues?: Partial<Todo>
    submitLabel?: string
    errors?: Partial<Record<"title" | "description", string>>
    processing?: boolean
  }>(),
  { submitLabel: "Save", processing: false }
);

const emit = defineEmits<{ submit: [payload: CreateTodoPayload] }>();

const title = ref(props.initialValues?.title ?? "");
const description = ref(props.initialValues?.description ?? "");

const titleEl = ref<HTMLInputElement | null>(null);
const descriptionEl = ref<HTMLTextAreaElement | null>(null);

// Focus first invalid field when server errors arrive
watch(
  () => props.errors,
  async (errors) => {
    if (!errors) return;
    await nextTick();
    if (errors.title) {
      titleEl.value?.focus();
    } else if (errors.description) {
      descriptionEl.value?.focus();
    }
  }
);

function handleSubmit() {
  emit("submit", {
    title: title.value,
    description: description.value || undefined,
  });
}

const inputClass = cn(
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2",
  "text-sm placeholder:text-muted-foreground",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  "disabled:cursor-not-allowed disabled:opacity-50"
);

const textareaClass = cn(
  "flex w-full rounded-md border border-input bg-background px-3 py-2",
  "text-sm placeholder:text-muted-foreground",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "resize-none"
);
</script>

<template>
  <form class="space-y-5" @submit.prevent="handleSubmit">
    <!-- Title -->
    <div class="space-y-1.5">
      <label for="title" class="text-sm font-medium">
        Title <span class="text-destructive">*</span>
      </label>
      <input
        id="title"
        ref="titleEl"
        v-model="title"
        type="text"
        placeholder="What needs to be done?"
        maxlength="120"
        :disabled="processing"
        :class="cn(inputClass, errors?.title && 'border-destructive focus-visible:ring-destructive')"
        aria-required="true"
        :aria-describedby="errors?.title ? 'title-error' : undefined"
      />
      <p v-if="errors?.title" id="title-error" class="text-xs text-destructive" role="alert">
        {{ errors.title }}
      </p>
    </div>

    <!-- Description -->
    <div class="space-y-1.5">
      <label for="description" class="text-sm font-medium">
        Description <span class="text-xs text-muted-foreground font-normal">(optional)</span>
      </label>
      <textarea
        id="description"
        ref="descriptionEl"
        v-model="description"
        placeholder="Add more details..."
        maxlength="500"
        rows="3"
        :disabled="processing"
        :class="cn(textareaClass, errors?.description && 'border-destructive focus-visible:ring-destructive')"
        :aria-describedby="errors?.description ? 'description-error' : undefined"
      />
      <p v-if="errors?.description" id="description-error" class="text-xs text-destructive" role="alert">
        {{ errors.description }}
      </p>
    </div>

    <div class="flex items-center gap-3">
      <UiButton type="submit" :disabled="processing">
        <span v-if="processing" class="flex items-center gap-2">
          <svg class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          Saving…
        </span>
        <span v-else>{{ submitLabel }}</span>
      </UiButton>
    </div>
  </form>
</template>
