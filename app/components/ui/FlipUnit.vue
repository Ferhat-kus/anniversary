<template>
  <div class="flip-card" :aria-label="label">
    <div class="half upper"><span class="digits">{{ topValue }}</span></div>
    <div class="half lower"><span class="digits">{{ bottomValue }}</span></div>

    <div v-if="flipping" class="half flap flap-upper" :key="`u-${sequence}`">
      <span class="digits">{{ previous }}</span>
    </div>
    <div v-if="flipping" class="half flap flap-lower" :key="`l-${sequence}`">
      <span class="digits">{{ display }}</span>
    </div>

    <div class="hinge"></div>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'

const props = withDefaults(defineProps<{ value: string; label?: string }>(), { label: '' })

const display = ref(props.value)
const previous = ref(props.value)
const flipping = ref(false)
const sequence = ref(0)
let timer: ReturnType<typeof setTimeout> | undefined

const topValue = computed(() => display.value)
const bottomValue = computed(() => flipping.value ? previous.value : display.value)

watch(() => props.value, (next, old) => {
  if (next === old) return
  previous.value = old
  display.value = next
  sequence.value++
  flipping.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    flipping.value = false
  }, 400)
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<style scoped>
.flip-card {
  position: relative;
  width: 100%;
  height: clamp(68px, 12vw, 92px);
  perspective: 700px;
  font-variant-numeric: tabular-nums;
}

.half {
  position: absolute;
  left: 0;
  right: 0;
  height: 50%;
  overflow: hidden;
  background: #fffafd;
  border: 1px solid #fbcfe8;
}

.upper {
  top: 0;
  border-radius: 8px 8px 0 0;
  border-bottom: none;
}

.lower {
  bottom: 0;
  border-radius: 0 0 8px 8px;
  border-top: none;
}

.digits {
  position: absolute;
  left: 0;
  width: 100%;
  height: 200%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Inter', sans-serif;
  font-size: clamp(34px, 7vw, 52px);
  font-weight: 300;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #4c0519;
}

.upper .digits {
  top: 0;
}

.lower .digits {
  bottom: 0;
}

.flap {
  z-index: 2;
  backface-visibility: hidden;
}

.flap-upper {
  top: 0;
  border-radius: 8px 8px 0 0;
  border-bottom: none;
  transform-origin: bottom center;
  animation: flip-out 0.2s ease-in forwards;
}

.flap-lower {
  bottom: 0;
  border-radius: 0 0 8px 8px;
  border-top: none;
  transform-origin: top center;
  transform: rotateX(90deg);
  animation: flip-in 0.2s 0.2s ease-out forwards;
}

.hinge {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  z-index: 3;
  height: 1px;
  background: #fbcfe8;
  transform: translateY(-0.5px);
}

@keyframes flip-out {
  from { transform: rotateX(0deg); }
  to { transform: rotateX(-90deg); }
}

@keyframes flip-in {
  from { transform: rotateX(90deg); }
  to { transform: rotateX(0deg); }
}

@media (prefers-reduced-motion: reduce) {
  .flap {
    display: none;
  }
}
</style>
