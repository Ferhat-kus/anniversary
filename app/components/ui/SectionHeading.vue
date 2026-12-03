<template>
  <div class="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-line pb-5">
    <div>
      <p class="label">
        <span class="text-muted">{{ index }}</span>
        <span class="mx-2 text-line">/</span>
        {{ eyebrow }}
      </p>
      <h2 class="mt-2 font-serif text-2xl tracking-tight text-ink md:text-3xl">
        {{ title }}
      </h2>
    </div>
    <p v-if="description" class="max-w-sm text-sm leading-relaxed text-muted md:text-right">
      {{ description }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  index: string
  eyebrow: string
  title: string
  description?: string
}>()
</script>
