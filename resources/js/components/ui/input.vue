<script setup lang="ts">
import { ref } from "vue";
import { cn } from "@/lib/utils";

defineProps<{
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  class?: string
}>();

defineEmits<{ "update:modelValue": [value: string] }>();

const inputEl = ref<HTMLInputElement | null>(null);

defineExpose({ focus: () => inputEl.value?.focus() });
</script>

<template>
  <input
    ref="inputEl"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="cn(
      'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2',
      'text-sm ring-offset-background',
      'placeholder:text-muted-foreground',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      'disabled:cursor-not-allowed disabled:opacity-50',
      $props.class
    )"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
