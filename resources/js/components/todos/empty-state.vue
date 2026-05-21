<script setup lang="ts">
import { Link } from "@inertiajs/vue3";
import UiButton from "@/components/ui/button.vue";
import { ClipboardList } from "lucide-vue-next";
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed py-16 text-center">
    <div class="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
      <ClipboardList class="h-7 w-7 text-muted-foreground" />
    </div>

    <div class="space-y-1">
      <p class="text-sm font-medium">No todos yet</p>
      <p class="text-sm text-muted-foreground">Create your first todo to get started.</p>
    </div>

    <Link href="/todos/create">
      <UiButton size="sm">New todo</UiButton>
    </Link>
  </div>
</template>
