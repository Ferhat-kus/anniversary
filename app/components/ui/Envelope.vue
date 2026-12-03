<template>
  <div class="flex flex-col items-center">
    <div class="perspective" @click="toggle">
      <div class="envelope" :class="{ open: isOpen }" role="button" tabindex="0"
           :aria-expanded="isOpen" @keydown.enter.prevent="toggle" @keydown.space.prevent="toggle">
        <div class="letter">
          <p class="letter-text">{{ letter }}</p>
          <p class="letter-sign">{{ signature }}</p>
        </div>
        <div class="pocket"></div>
        <div class="flap"></div>
        <div class="seal" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </div>
      </div>
    </div>

    <button type="button"
            class="mt-8 rounded-full border border-accent px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-accent transition hover:bg-accent hover:text-white active:scale-[0.98]"
            @click="toggle">
      {{ isOpen ? 'Zarfı Kapat' : 'Zarfı Aç' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

withDefaults(defineProps<{
  letter?: string
  signature?: string
}>(), {
  letter: 'Aşkım, seninle geçen her gün bir hazine. İyi ki varsın, iyi ki biz olmuşuz. Seni çok seviyorum.',
  signature: 'Sonsuza kadar senin',
})

const isOpen = ref(false)
const toggle = () => {
  isOpen.value = !isOpen.value
}
</script>

<style scoped>
.perspective {
  perspective: 1200px;
}

.envelope {
  position: relative;
  width: min(86vw, 380px);
  height: 250px;
  cursor: pointer;
  outline: none;
}

.envelope:focus-visible {
  outline: 2px solid #db2777;
  outline-offset: 6px;
  border-radius: 8px;
}

.letter {
  position: absolute;
  left: 6%;
  right: 6%;
  bottom: 8%;
  height: 82%;
  padding: 24px 26px;
  background: #fffafd;
  border: 1px solid #fbcfe8;
  border-radius: 6px;
  box-shadow: 0 14px 34px rgba(219, 39, 119, 0.15);
  transform: translateY(0);
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  z-index: 1;
  overflow: hidden;
}

.envelope.open .letter {
  transform: translateY(-64%);
  z-index: 4;
}

.letter-text {
  font-family: 'Playfair Display', serif;
  font-size: 15px;
  line-height: 1.6;
  color: #4c0519;
  text-align: center;
}

.letter-sign {
  margin-top: 14px;
  text-align: right;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #db2777;
}

.pocket {
  position: absolute;
  inset: 0;
  border-radius: 6px;
  background: linear-gradient(135deg, #fbcfe8, #f9a8d4);
  clip-path: polygon(0 0, 50% 42%, 100% 0, 100% 100%, 0 100%);
  border: 1px solid #f9a8d4;
  box-shadow: inset 0 0 60px rgba(219, 39, 119, 0.08);
  z-index: 3;
}

.flap {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 52%;
  background: linear-gradient(135deg, #fce7f3, #fbcfe8);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: top center;
  transition: transform 0.6s ease;
  z-index: 5;
  backface-visibility: hidden;
}

.envelope.open .flap {
  transform: rotateX(180deg);
  z-index: 2;
}

.seal {
  position: absolute;
  top: 46%;
  left: 50%;
  z-index: 6;
  display: flex;
  height: 42px;
  width: 42px;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: #db2777;
  color: #ffffff;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s;
  box-shadow: 0 6px 16px rgba(219, 39, 119, 0.35);
}

.envelope.open .seal {
  opacity: 0;
}
</style>
