<script setup lang="ts">
import { computed } from "vue";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    variant?: "default" | "destructive" | "outline" | "ghost"
    size?: "default" | "sm" | "lg" | "icon"
    disabled?: boolean
    type?: "button" | "submit" | "reset"
  }>(),
  { variant: "default", size: "default", type: "button" }
);

const classes = computed(() =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    {
      default: "bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 h-10 px-4 py-2",
      outline: "border border-input bg-background hover:bg-secondary h-10 px-4 py-2",
      ghost: "hover:bg-secondary h-10 px-4 py-2",
    }[props.variant],
    {
      default: "",
      sm: "h-8 px-3 text-xs",
      lg: "h-12 px-8",
      icon: "h-10 w-10",
    }[props.size]
  )
);
</script>

<template>
  <button :type="type" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
