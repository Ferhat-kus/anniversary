<template>
  <div v-if="items.length">
    <div class="mb-5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-muted">
      <span>{{ items.length }} kare</span>
      <span class="tabular-nums">{{ yearRange }}</span>
    </div>

    <!-- Öne çıkan kare -->
    <button type="button"
            class="group relative block w-full overflow-hidden rounded-lg border border-line bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            @click="open(0)">
      <img :src="items[0].url" :alt="items[0].caption" :width="items[0].width" :height="items[0].height"
           loading="eager" decoding="async"
           class="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] md:aspect-[21/9]">
      <span class="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent"></span>
      <span class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-6">
        <span class="text-left">
          <span class="block text-[10px] uppercase tracking-[0.22em] text-white/60">Öne çıkan</span>
          <span class="mt-1 block font-serif text-lg text-white md:text-2xl">{{ items[0].caption }}</span>
        </span>
        <span class="hidden shrink-0 items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/70 sm:flex">
          Büyüt
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </span>
      </span>
      <span class="absolute right-4 top-4 rounded-full bg-paper/90 px-2.5 py-1 text-[10px] font-medium tabular-nums tracking-[0.15em] text-ink md:right-6 md:top-6">
        {{ pad(1) }}
      </span>
    </button>

    <!-- Masonry galeri -->
    <div class="mt-3 columns-2 gap-3 md:mt-4 md:columns-3 md:gap-4">
      <figure v-for="(photo, offset) in rest" :key="photo.id" class="mb-3 break-inside-avoid md:mb-4">
        <button type="button"
                class="group relative block w-full overflow-hidden rounded-lg border border-line bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                @click="open(offset + 1)">
          <img :src="photo.url" :alt="photo.caption" :width="photo.width" :height="photo.height"
               loading="lazy" decoding="async"
               class="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]">
          <span class="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>
          <span class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span class="text-xs font-medium text-white">{{ photo.caption }}</span>
            <span class="text-[10px] uppercase tracking-[0.2em] text-white/70">Büyüt</span>
          </span>
          <span class="absolute right-2.5 top-2.5 rounded-full bg-paper/90 px-2 py-0.5 text-[10px] font-medium tabular-nums tracking-[0.12em] text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {{ pad(offset + 2) }}
          </span>
        </button>
        <figcaption class="mt-2 flex items-baseline justify-between gap-2">
          <span class="truncate text-[11px] text-muted">{{ photo.caption }}</span>
          <span class="shrink-0 text-[10px] tabular-nums tracking-[0.15em] text-muted/60">{{ pad(offset + 2) }}</span>
        </figcaption>
      </figure>
    </div>

    <div v-if="remaining" class="mt-6 text-center">
      <button type="button"
              class="rounded-full border border-line bg-white px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition hover:border-accent hover:text-accent active:scale-[0.98]"
              @click="visibleCount += PAGE_SIZE">
        Daha fazla göster ({{ remaining }})
      </button>
    </div>

    <Teleport to="body">
      <div v-if="active"
           class="fixed inset-0 z-50 flex flex-col bg-ink/95 p-4 md:p-8"
           @click="close">
        <div class="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/60">
          <span class="tabular-nums">{{ pad(activePos) }} / {{ pad(items.length) }}</span>
          <button type="button"
                  class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10"
                  aria-label="Kapat"
                  @click.stop="close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="relative flex min-h-0 flex-1 items-center justify-center" @click.stop>
          <button type="button"
                  class="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 md:left-4"
                  aria-label="Önceki fotoğraf"
                  @click="prev">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <figure class="flex max-h-full max-w-5xl flex-col items-center">
            <img :src="active.url" :alt="active.caption"
                 class="max-h-[72vh] w-auto rounded-lg object-contain">
            <figcaption class="mt-5 flex flex-col items-center gap-1">
              <span class="font-serif text-lg text-white md:text-xl">{{ active.caption }}</span>
              <span class="text-[10px] uppercase tracking-[0.22em] text-white/50">
                {{ pad(activePos) }} · {{ items.length }} kareden
              </span>
            </figcaption>
          </figure>

          <button type="button"
                  class="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 md:right-4"
                  aria-label="Sonraki fotoğraf"
                  @click="next">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </Teleport>
  </div>

  <div v-else class="rounded-lg border border-dashed border-line bg-white/60 px-6 py-12 text-center">
    <p class="font-serif text-xl text-ink">Albüm henüz boş</p>
    <p class="mt-2 text-sm text-muted">Telefonundan fotoğraf ekleyerek anıları biriktirmeye başla.</p>
    <NuxtLink to="/upload"
              class="mt-5 inline-block rounded-full bg-accent px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-accent/90">
      Fotoğraf yükle
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { MEETING_DATE } from '~/utils/anniversary'
import type { Photo } from '~/types/photo'

const PAGE_SIZE = 25

const props = defineProps<{ photos?: Photo[] }>()
const items = computed(() => props.photos ?? [])
const visibleCount = ref(PAGE_SIZE)
const rest = computed(() => items.value.slice(1, visibleCount.value))
const remaining = computed(() => Math.max(0, items.value.length - visibleCount.value))

const activeIndex = ref<number | null>(null)
const active = computed(() => activeIndex.value === null ? null : items.value[activeIndex.value])
const activePos = computed(() => activeIndex.value === null ? 0 : activeIndex.value + 1)

const yearRange = computed(() => {
  const start = MEETING_DATE.getFullYear()
  const end = Math.max(new Date().getFullYear(), start)
  return start === end ? `${start}` : `${start} — ${end}`
})

const pad = (value: number) => value.toString().padStart(2, '0')

const open = (index: number) => {
  activeIndex.value = index
}

const close = () => {
  activeIndex.value = null
}

const next = () => {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value + 1) % items.value.length
}

const prev = () => {
  if (activeIndex.value === null) return
  activeIndex.value = (activeIndex.value - 1 + items.value.length) % items.value.length
}

const onKeydown = (event: KeyboardEvent) => {
  if (activeIndex.value === null) return
  if (event.key === 'Escape') close()
  if (event.key === 'ArrowRight') next()
  if (event.key === 'ArrowLeft') prev()
}

watch(activeIndex, (value) => {
  if (!import.meta.client) return
  document.body.style.overflow = value === null ? '' : 'hidden'
})

watch(() => items.value.length, () => {
  visibleCount.value = PAGE_SIZE
})

onMounted(() => window.addEventListener('keydown', onKeydown))

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (import.meta.client) document.body.style.overflow = ''
})
</script>
