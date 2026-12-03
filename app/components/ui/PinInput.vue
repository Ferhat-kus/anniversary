<template>
  <div class="flex min-h-dvh items-center justify-center px-6 py-16">
    <div class="w-full max-w-sm">
      <div class="flex items-center gap-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-accent" aria-hidden="true">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
        <span class="font-serif text-lg tracking-tight text-ink">Bizim Hikâyemiz</span>
      </div>

      <div class="mt-16">
        <p class="label">Özel alan</p>
        <h1 class="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl">Hoş geldin</h1>
        <p class="mt-3 text-sm leading-relaxed text-muted">
          Devam etmek için tanışma tarihimizi gir.
        </p>
      </div>

      <div class="mt-10">
        <div class="flex justify-between gap-2" role="group" aria-label="Altı haneli giriş kodu">
          <div v-for="i in 6" :key="i"
               class="flex h-14 flex-1 items-center justify-center rounded-md border text-lg font-medium tabular-nums transition"
               :class="[
                 pin[i - 1] ? 'border-ink text-ink' : 'border-line text-transparent',
                 error && i === pin.length + 1 ? 'border-accent' : '',
               ]">
            <span v-if="pin[i - 1]">{{ pin[i - 1] }}</span>
            <span v-else class="h-1.5 w-1.5 rounded-full bg-line"></span>
          </div>
        </div>

        <div class="mt-6 grid grid-cols-3 gap-2">
          <button v-for="n in [1, 2, 3, 4, 5, 6, 7, 8, 9]" :key="n" type="button"
                  class="h-14 rounded-md border border-line bg-white text-lg font-medium text-ink transition hover:border-ink/30 hover:bg-paper active:scale-[0.98]"
                  @click="inputDigit(n.toString())">
            {{ n }}
          </button>

          <button type="button"
                  class="flex h-14 items-center justify-center rounded-md border border-line bg-white text-ink transition hover:border-ink/30 hover:bg-paper active:scale-[0.98]"
                  aria-label="Son rakamı sil"
                  @click="backspace">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 5H9l-7 7 7 7h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z" />
              <path d="m18 9-6 6M12 9l6 6" />
            </svg>
          </button>

          <button type="button"
                  class="h-14 rounded-md border border-line bg-white text-lg font-medium text-ink transition hover:border-ink/30 hover:bg-paper active:scale-[0.98]"
                  @click="inputDigit('0')">
            0
          </button>

          <button type="button"
                  class="h-14 rounded-md border border-line bg-white text-[11px] font-medium uppercase tracking-[0.18em] text-muted transition hover:border-ink/30 hover:bg-paper active:scale-[0.98]"
                  @click="clear">
            Temizle
          </button>
        </div>

        <p v-if="error" role="alert" class="mt-4 text-center text-xs text-accent">
          Yanlış tarih. {{ authStore.maxAttempts - authStore.attempts }} deneme kaldı.
        </p>

        <p class="mt-6 text-center text-[10px] uppercase tracking-[0.22em] text-muted">
          İpucu: gün.ay.yıl
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const authStore = useAuthStore()
const router = useRouter()

const pin = ref('')
const error = ref(false)

const inputDigit = (digit: string) => {
  if (pin.value.length < 6) {
    pin.value += digit
    if (pin.value.length === 6) {
      verifyPin()
    }
  }
}

const backspace = () => {
  pin.value = pin.value.slice(0, -1)
  error.value = false
}

const clear = () => {
  pin.value = ''
  error.value = false
}

const verifyPin = () => {
  if (authStore.verifyPin(pin.value)) {
    router.push('/anniversary')
  } else {
    error.value = true
    setTimeout(() => {
      pin.value = ''
      error.value = false
    }, 1000)
  }
}
</script>
