<script setup lang="ts">
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    variant?: "default" | "destructive"
    class?: string
  }>(),
  { variant: "default" }
);
</script>

<template>
  <div
    role="alert"
    :class="cn(
      'relative w-full rounded-lg border p-4 text-sm',
      props.variant === 'destructive'
        ? 'border-destructive/50 text-destructive'
        : 'bg-background text-foreground',
      $props.class
    )"
  >
    <slot />
  </div>
</template>
