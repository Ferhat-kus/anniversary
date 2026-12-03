<template>
  <div class="min-h-dvh text-ink">
    <header class="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur">
      <div class="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <NuxtLink to="/anniversary" class="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-accent" aria-hidden="true">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
          <span class="font-serif text-lg tracking-tight">Fotoğraf Yükle</span>
        </NuxtLink>
        <NuxtLink to="/anniversary"
                  class="rounded-full border border-line px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition hover:border-ink/40 active:scale-[0.98]">
          Albüme dön
        </NuxtLink>
      </div>
    </header>

    <main class="mx-auto max-w-3xl px-6 py-12 md:py-16">
      <p class="label">Galeri</p>
      <h1 class="mt-4 font-serif text-3xl tracking-tight md:text-4xl">
        Telefonundan fotoğraf ekle
      </h1>
      <p class="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        Birden fazla fotoğraf seçebilirsin. Yüklemeden önce fotoğraflar otomatik olarak
        küçültülür, böylece albüm hızlı açılır.
      </p>

      <div class="mt-8 rounded-lg border border-line bg-white p-6">
        <input ref="fileInput" type="file" accept="image/*" multiple class="hidden" @change="onFileChange">

        <button type="button"
                class="flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-line bg-paper/60 px-6 py-10 text-center transition hover:border-accent"
                :disabled="uploading"
                @click="fileInput?.click()">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="text-accent" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
          <span class="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
            Fotoğraf seç
          </span>
          <span class="text-xs text-muted">Galerinden bir veya daha fazla kare</span>
        </button>

        <p v-if="files.length" class="mt-4 text-center text-xs text-muted">
          <span class="font-medium text-ink">{{ files.length }}</span> fotoğraf seçildi
          · {{ totalSize }}
        </p>

        <div v-if="uploading" class="mt-6">
          <div class="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-muted">
            <span>{{ doneCount }} / {{ files.length }} yüklendi</span>
            <span>{{ progress }}%</span>
          </div>
          <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
            <div class="h-full rounded-full bg-accent transition-all duration-300" :style="{ width: `${progress}%` }"></div>
          </div>
          <p class="mt-2 truncate text-center text-xs text-muted">{{ currentFile }}</p>
        </div>

        <button type="button"
                class="mt-6 w-full rounded-full bg-accent px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-accent/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                :disabled="!files.length || uploading"
                @click="upload">
          {{ uploading ? 'Yükleniyor...' : `${files.length || ''} fotoğrafı yükle` }}
        </button>
      </div>

      <div v-if="finished" class="mt-6 rounded-lg border border-line bg-white p-6">
        <p class="text-sm font-medium text-ink">
          {{ doneCount }} fotoğraf yüklendi<span v-if="failures.length">, {{ failures.length }} tanesi yüklenemedi</span>.
        </p>
        <p v-if="failures.length" class="mt-2 text-xs leading-relaxed text-muted">
          Yüklenemeyenler: {{ failures.join(', ') }}
        </p>
        <NuxtLink to="/anniversary"
                  class="mt-4 inline-block rounded-full bg-accent px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-accent/90">
          Albümü gör
        </NuxtLink>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

definePageMeta({
  middleware: 'auth',
})

const MAX_DIMENSION = 2000
const JPEG_QUALITY = 0.85
const BUCKET = 'photos'

const { $supabase } = useNuxtApp()

const fileInput = ref<HTMLInputElement | null>(null)
const files = ref<File[]>([])
const uploading = ref(false)
const finished = ref(false)
const doneCount = ref(0)
const currentFile = ref('')
const failures = ref<string[]>([])

const totalSize = computed(() => {
  const bytes = files.value.reduce((sum, file) => sum + file.size, 0)
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
})

const progress = computed(() => {
  if (!files.value.length) return 0
  return Math.round((doneCount.value / files.value.length) * 100)
})

const onFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement
  files.value = Array.from(input.files ?? [])
  doneCount.value = 0
  failures.value = []
  finished.value = false
}

const slugify = (name: string) => {
  const map: Record<string, string> = {
    ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u',
    Ç: 'c', Ğ: 'g', İ: 'i', Ö: 'o', Ş: 's', Ü: 'u',
  }
  const cleaned = name
    .replace(/\.[^.]+$/, '')
    .replace(/[çğıöşüÇĞİÖŞÜ]/g, char => map[char] ?? char)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)

  return cleaned || 'foto'
}

const randomId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID().replace(/-/g, '').slice(0, 8)
  }
  return Math.random().toString(36).slice(2, 10).padEnd(8, '0')
}

const loadImage = (file: File) => new Promise<HTMLImageElement>((resolve, reject) => {
  const url = URL.createObjectURL(file)
  const image = new Image()
  image.onload = () => {
    URL.revokeObjectURL(url)
    resolve(image)
  }
  image.onerror = () => {
    URL.revokeObjectURL(url)
    reject(new Error('Fotoğraf okunamadı'))
  }
  image.src = url
})

const compress = async (file: File) => {
  const image = await loadImage(file)
  const scale = Math.min(1, MAX_DIMENSION / Math.max(image.naturalWidth, image.naturalHeight))
  const width = Math.max(1, Math.round(image.naturalWidth * scale))
  const height = Math.max(1, Math.round(image.naturalHeight * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Fotoğraf işlenemedi')

  context.drawImage(image, 0, 0, width, height)

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('Fotoğraf sıkıştırılamadı'))
    }, 'image/jpeg', JPEG_QUALITY)
  })
}

const upload = async () => {
  if (!files.value.length || uploading.value) return

  uploading.value = true
  finished.value = false
  doneCount.value = 0
  failures.value = []

  for (const file of files.value) {
    currentFile.value = file.name
    try {
      const blob = await compress(file)
      const path = `${Date.now()}-${randomId()}-${slugify(file.name)}.jpg`
      const { error } = await $supabase.storage
        .from(BUCKET)
        .upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' })

      if (error) throw error
      doneCount.value++
    } catch {
      failures.value.push(file.name)
    }
  }

  currentFile.value = ''
  uploading.value = false
  finished.value = true
  files.value = []
  if (fileInput.value) fileInput.value.value = ''
}
</script>
