<script setup lang="ts">
</script>

<template>
  <div class="min-h-screen bg-background text-foreground">
    <header class="border-b">
      <div class="mx-auto max-w-3xl px-6 py-4">
        <span class="text-lg font-semibold tracking-tight">Todos</span>
      </div>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>
