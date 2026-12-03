<template>
  <button type="button"
          class="group relative w-full rounded-lg border p-5 text-left transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          :class="selected
            ? 'border-accent bg-accent-soft/50'
            : 'border-line bg-white hover:-translate-y-0.5 hover:border-ink/30'"
          :aria-pressed="selected"
          @click="$emit('toggle', coupon.id)">
    <div class="flex items-start justify-between">
      <span :class="selected ? 'text-accent' : 'text-ink'">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path v-for="(d, index) in iconPaths" :key="index" :d="d" />
        </svg>
      </span>
      <span class="flex h-5 w-5 items-center justify-center rounded-full border transition"
            :class="selected ? 'border-accent bg-accent text-white' : 'border-line text-transparent'">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
    </div>

    <h3 class="mt-5 font-serif text-lg text-ink">{{ coupon.title }}</h3>
    <p class="mt-1 text-xs leading-relaxed text-muted">{{ coupon.description }}</p>
    <p class="mt-4 text-[10px] uppercase tracking-[0.2em]"
       :class="selected ? 'text-accent' : 'text-muted'">
      {{ selected ? 'Seçildi' : label }}
    </p>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  coupon: {
    id: string
    title: string
    description?: string
    type: string
  }
  selected?: boolean
}>()

defineEmits<{ toggle: [id: string] }>()

const iconMap: Record<string, string[]> = {
  dinner: [
    'M3 2v7c0 1.1.9 2 2 2h1a2 2 0 0 0 2-2V2',
    'M7 2v20',
    'M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7',
  ],
  massage: [
    'm12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z',
  ],
  breakfast: [
    'M17 8h1a2 2 0 1 1 0 4h-1',
    'M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z',
    'M6 2v2',
    'M10 2v2',
    'M14 2v2',
  ],
  ice_skating: [
    'M12 2v20',
    'M2 12h20',
    'M4.9 4.9l14.2 14.2',
    'M19.1 4.9 4.9 19.1',
  ],
}

const labelMap: Record<string, string> = {
  dinner: 'Yemek',
  massage: 'Bakım',
  breakfast: 'Kahvaltı',
  ice_skating: 'Aktivite',
}

const iconPaths = computed(() => iconMap[props.coupon.type] ?? iconMap.massage)
const label = computed(() => labelMap[props.coupon.type] ?? 'Hediye')
</script>
