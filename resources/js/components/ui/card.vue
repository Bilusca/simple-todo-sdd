<script setup lang="ts">
defineOptions({ inheritAttrs: false });
</script>

<template>
  <div
    v-bind="$attrs"
    :class="[
      'rounded-xl border bg-card text-card-foreground shadow-sm',
      ($attrs.class as string | undefined),
    ]"
  >
    <slot />
  </div>
</template>
