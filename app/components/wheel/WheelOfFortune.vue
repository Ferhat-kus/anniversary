<template>
  <div class="relative mx-auto w-full max-w-md">
    <div class="relative aspect-square w-full">
      <canvas ref="canvas"
              class="h-full w-full rounded-full border border-line"
              :style="{ transform: `rotate(${rotation}deg)`, transition: spinning ? 'transform 4.2s cubic-bezier(0.15, 0.85, 0.15, 1)' : 'none' }"></canvas>

      <button type="button" @click="spin" :disabled="spinning || spunToday"
              class="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-[11px] font-medium uppercase tracking-[0.18em] text-white shadow-lg transition hover:bg-accent/90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70">
        {{ spinning ? '...' : spunToday ? 'Yarın' : 'Çevir' }}
      </button>

      <div class="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
        <div class="h-0 w-0 border-l-[16px] border-r-[16px] border-t-[26px] border-l-transparent border-r-transparent border-t-accent"></div>
      </div>
    </div>

    <div class="mt-8 min-h-[88px] text-center">
      <div v-if="result" class="rounded-lg border border-line bg-white px-6 py-5">
        <p class="label">Sonuç</p>
        <p class="mt-2 font-serif text-xl text-ink">{{ result }}</p>
      </div>
      <p v-else class="text-xs uppercase tracking-[0.2em] text-muted">
        {{ spinning ? 'Çark dönüyor' : 'Şansını dene' }}
      </p>
    </div>

    <p v-if="spunToday && result" class="mt-4 text-center text-[11px] uppercase tracking-[0.2em] text-muted">
      Bugünkü şansını kullandın, yarın tekrar gel
    </p>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

const STORAGE_KEY = 'anniversary_wheel_spin'

const requests = [
  'Seni seviyorum demem',
  'Seni kucaklamam',
  'Sana çiçek almam',
  'Senin için şarkı söylemem',
  'Özel bir akşam yemeği',
  'Sana mesaj atmam',
  'Seni kahkaha attırma',
  'Sana sürpriz yapmam',
  'Seninle film izlemem',
  'Sana bir şiir yazmam',
  'Seninle dans etmem',
  'Seni öpmem',
]

const canvas = ref<HTMLCanvasElement | null>(null)
const rotation = ref(0)
const spinning = ref(false)
const result = ref('')
const spunToday = ref(false)

const todayKey = () => {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

const saveSpin = (value: string) => {
  if (!import.meta.client) return
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    date: todayKey(),
    result: value,
    rotation: rotation.value,
  }))
}

const loadSpin = () => {
  if (!import.meta.client) return
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const saved = JSON.parse(raw) as { date?: string; result?: string; rotation?: number }
    if (saved.date !== todayKey() || !saved.result) return
    result.value = saved.result
    rotation.value = Number(saved.rotation) || 0
    spunToday.value = true
  } catch {
    localStorage.removeItem(STORAGE_KEY)
  }
}

const drawLabel = (
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  maxWidth: number
) => {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''

  for (const word of words) {
    const test = line ? `${line} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  }
  if (line) lines.push(line)

  const lineHeight = 18
  lines.forEach((item, index) => {
    const offset = (index - (lines.length - 1) / 2) * lineHeight
    ctx.fillText(item, x, offset)
  })
}

const drawWheel = () => {
  if (!canvas.value) return
  const size = 800
  canvas.value.width = size
  canvas.value.height = size
  const ctx = canvas.value.getContext('2d')
  if (!ctx) return

  const center = size / 2
  const radius = center - 8
  const segment = (Math.PI * 2) / requests.length

  requests.forEach((request, index) => {
    const start = index * segment
    const end = start + segment
    const dark = index % 2 === 0

    ctx.beginPath()
    ctx.moveTo(center, center)
    ctx.arc(center, center, radius, start, end)
    ctx.closePath()
    ctx.fillStyle = dark ? '#db2777' : '#fbcfe8'
    ctx.fill()

    ctx.strokeStyle = '#fdf2f8'
    ctx.lineWidth = 3
    ctx.stroke()

    ctx.save()
    ctx.translate(center, center)
    ctx.rotate(start + segment / 2)
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = dark ? '#ffffff' : '#4c0519'
    ctx.font = '500 21px Inter, sans-serif'
    drawLabel(ctx, request, radius - 26, radius * 0.6)
    ctx.restore()
  })

  ctx.beginPath()
  ctx.arc(center, center, radius, 0, Math.PI * 2)
  ctx.strokeStyle = '#4c0519'
  ctx.lineWidth = 8
  ctx.stroke()
}

const spin = () => {
  if (spinning.value || spunToday.value) return
  spinning.value = true
  result.value = ''

  const index = Math.floor(Math.random() * requests.length)
  const segmentDeg = 360 / requests.length
  const centerAngle = index * segmentDeg + segmentDeg / 2
  const targetMod = (270 - centerAngle + 360) % 360
  const base = rotation.value + 360 * 5
  const delta = (targetMod - (base % 360) + 360) % 360

  rotation.value = base + delta

  window.setTimeout(() => {
    spinning.value = false
    result.value = requests[index]
    spunToday.value = true
    saveSpin(result.value)
  }, 4300)
}

defineExpose({ spin })

onMounted(() => {
  loadSpin()
  drawWheel()
})
</script>
