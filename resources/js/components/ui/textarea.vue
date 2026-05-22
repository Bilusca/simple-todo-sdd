<script setup lang="ts">
import { ref } from "vue";
import { cn } from "@/lib/utils";

defineProps<{
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  rows?: number
  class?: string
}>();

defineEmits<{ "update:modelValue": [value: string] }>();

const textareaEl = ref<HTMLTextAreaElement | null>(null);

defineExpose({ focus: () => textareaEl.value?.focus() });
</script>

<template>
  <textarea
    ref="textareaEl"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :rows="rows ?? 3"
    :class="cn(
      'flex w-full rounded-md border border-input bg-background px-3 py-2',
      'text-sm ring-offset-background',
      'placeholder:text-muted-foreground',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      'disabled:cursor-not-allowed disabled:opacity-50',
      'resize-none',
      $props.class
    )"
    @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
  />
</template>
