<template>
  <div>
    <div class="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[10px] uppercase tracking-[0.22em] text-muted">
      <span>Birlikte</span>
      <span class="tabular-nums">{{ formattedMeetingDate }} — bugün</span>
    </div>

    <div class="grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
      <div v-for="unit in units" :key="unit.label">
        <UiFlipUnit :value="unit.value" :label="unit.label" />
        <p class="mt-2.5 text-center text-[10px] uppercase tracking-[0.2em] text-muted">
          {{ unit.label }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { MEETING_DATE, computeElapsed, type CounterParts } from '~/utils/anniversary'

const parts = ref<CounterParts | null>(null)
let timer: ReturnType<typeof setInterval> | undefined

const pad = (value: number) => value.toString().padStart(2, '0')

const formattedMeetingDate = computed(() =>
  MEETING_DATE.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
)

const units = computed(() => {
  const value = parts.value
  return [
    { label: 'Yıl', value: value ? value.years.toString() : '0' },
    { label: 'Ay', value: value ? value.months.toString() : '0' },
    { label: 'Gün', value: value ? value.days.toString() : '0' },
    { label: 'Saat', value: value ? pad(value.hours) : '00' },
    { label: 'Dakika', value: value ? pad(value.minutes) : '00' },
    { label: 'Saniye', value: value ? pad(value.seconds) : '00' },
  ]
})

const tick = () => {
  parts.value = computeElapsed(MEETING_DATE, new Date())
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
