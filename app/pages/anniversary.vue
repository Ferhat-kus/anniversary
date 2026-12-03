<template>
  <div class="min-h-dvh text-ink">
    <header class="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div class="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="text-accent" aria-hidden="true">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
          <span class="font-serif text-lg tracking-tight">Bizim Hikâyemiz</span>
        </div>

        <nav class="flex items-center gap-2">
          <NuxtLink to="/upload"
                    class="rounded-full border border-line px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition hover:border-ink/40 active:scale-[0.98]">
            Yükle
          </NuxtLink>
          <button type="button"
                  class="rounded-full bg-accent px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-accent/90 active:scale-[0.98]"
                  @click="spinAndScroll">
            Çarkı Çevir
          </button>
          <button type="button"
                  class="rounded-full border border-line px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition hover:border-ink/40 active:scale-[0.98]"
                  @click="logout">
            Çıkış
          </button>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-6">
      <section class="py-16 md:py-24">
        <p class="label">{{ meetingDate }} — bugün</p>
        <h1 class="mt-5 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
          Birlikte geçen her gün,<br class="hidden md:block"> yeni bir anı.
        </h1>
        <p class="mt-6 max-w-xl text-sm leading-relaxed text-muted md:text-base">
          İlk tanıştığımız günden bu yana geçen zaman. Küçük anlar, büyük bir hikâye.
        </p>

        <div class="mt-12 md:mt-16">
          <UiAnniversaryCounter />
        </div>
      </section>

      <section class="border-t border-line py-14 md:py-20">
        <UiSectionHeading index="01" eyebrow="Anılar" title="Fotoğraf Albümü"
                          description="Birlikte biriktirdiğimiz kareler. Büyütmek için fotoğrafa dokun." />
        <AlbumPhotoGrid :photos="photos ?? []" />
      </section>

      <section class="border-t border-line py-14 md:py-20">
        <UiSectionHeading index="02" eyebrow="Mektup" title="Sana bir not"
                          description="Zarfı aç, içindeki küçük sürprizi oku." />
        <UiEnvelope />
      </section>

      <section class="border-t border-line py-14 md:py-20">
        <UiSectionHeading index="03" eyebrow="Yerler" title="Birlikte olduğumuz yerler"
                          description="Geri dönüp baktığımızda bizi biz yapan noktalar." />
        <MapLocationMap :locations="locations" />
      </section>

      <section class="border-t border-line py-14 md:py-20">
        <UiSectionHeading index="04" eyebrow="Hediyeler" title="Hediye kuponları"
                          description="Bu yıl kullanmak istediklerini seç, gerisini bana bırak." />

        <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
          <CouponsCouponCard v-for="coupon in coupons" :key="coupon.id"
                             :coupon="coupon"
                             :selected="selectedCoupons.includes(coupon.id)"
                             @toggle="toggleCoupon" />
        </div>

        <p class="mt-4 text-right text-[11px] uppercase tracking-[0.2em] text-muted">
          {{ selectedCoupons.length }} / {{ coupons.length }} seçildi
        </p>
      </section>

      <section ref="wheelSection" class="border-t border-line py-14 md:py-20">
        <UiSectionHeading index="05" eyebrow="Şans" title="Aşk çarkı"
                          description="Çarkı çevir, sana düşen küçük görevi gör." />
        <WheelOfFortune ref="wheelRef" />
      </section>
    </main>

    <footer class="border-t border-line">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-[10px] uppercase tracking-[0.22em] text-muted sm:flex-row">
        <span>Bizim Hikâyemiz</span>
        <span>Sevgiyle hazırlandı</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { MEETING_DATE } from '~/utils/anniversary'
import type { Photo } from '~/types/photo'

definePageMeta({
  middleware: 'auth',
})

const authStore = useAuthStore()
const router = useRouter()

const { data: photos } = await useFetch<Photo[]>('/api/photos')

const meetingDate = computed(() =>
  MEETING_DATE.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
)

const wheelSection = ref<HTMLElement | null>(null)
const wheelRef = ref<{ spin: () => void } | null>(null)

const spinAndScroll = () => {
  wheelSection.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  window.setTimeout(() => wheelRef.value?.spin(), 500)
}

const logout = () => {
  authStore.logout()
  router.push('/')
}

const locations = [
  { name: 'İlk Buluşmamız', lat: 41.0369, lng: 28.9850, memory: 'Her şeyin başladığı gün' },
  { name: 'Kahve Molamız', lat: 41.0256, lng: 28.9744, memory: 'Saatlerce konuştuğumuz kafe' },
  { name: 'Deniz Kenarı', lat: 41.0439, lng: 29.0094, memory: 'Birlikte gün batımını izledik' },
  { name: 'İlk Dans', lat: 40.9901, lng: 29.0270, memory: 'Unutulmaz gece' },
]

const coupons = [
  { id: 'dinner', type: 'dinner', title: 'Akşam Yemeği', description: 'Senin seçtiğin restoranda baş başa' },
  { id: 'massage', type: 'massage', title: 'Masaj', description: 'Rahatlatıcı bir masaj seansı' },
  { id: 'breakfast', type: 'breakfast', title: 'Kahvaltı', description: 'Birlikte keyifli bir kahvaltı' },
  { id: 'ice_skating', type: 'ice_skating', title: 'Buz Pateni', description: 'El ele buzda dans' },
]

const selectedCoupons = ref<string[]>([])

const toggleCoupon = (id: string) => {
  selectedCoupons.value = selectedCoupons.value.includes(id)
    ? selectedCoupons.value.filter(item => item !== id)
    : [...selectedCoupons.value, id]
}

onMounted(() => {
  try {
    const raw = localStorage.getItem('anniversary_coupons')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) selectedCoupons.value = parsed
    }
  } catch {
    selectedCoupons.value = []
  }
})

watch(selectedCoupons, (value) => {
  if (import.meta.client) {
    localStorage.setItem('anniversary_coupons', JSON.stringify(value))
  }
}, { deep: true })
</script>
