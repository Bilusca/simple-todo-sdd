<script setup lang="ts">
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuPortal,
  DropdownMenuContent,
  DropdownMenuItem,
} from "radix-vue";

defineProps<{ open?: boolean }>();
defineEmits<{ "update:open": [value: boolean] }>();
</script>

<template>
  <DropdownMenuRoot :open="open" @update:open="$emit('update:open', $event)">
    <DropdownMenuTrigger as-child>
      <slot name="trigger" />
    </DropdownMenuTrigger>

    <DropdownMenuPortal>
      <DropdownMenuContent
        class="z-50 min-w-32 overflow-hidden rounded-md border bg-background p-1 shadow-md"
        :side-offset="4"
      >
        <slot />
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>

<script lang="ts">
export { DropdownMenuItem };
</script>
