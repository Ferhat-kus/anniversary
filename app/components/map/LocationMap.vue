<template>
  <div class="relative">
    <div ref="mapContainer" class="z-0 h-[420px] w-full overflow-hidden rounded-lg border border-line"></div>
    <div class="absolute right-4 top-4 z-10 rounded-md border border-line bg-paper/90 px-3 py-2 backdrop-blur">
      <p class="text-[11px] uppercase tracking-[0.18em] text-ink">
        {{ items.length }} yer
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

export interface MapLocation {
  name: string
  lat: number
  lng: number
  memory?: string
}

const defaultLocations: MapLocation[] = [
  { name: 'İlk Buluşmamız', lat: 41.0369, lng: 28.9850, memory: 'Her şeyin başladığı gün' },
  { name: 'Kahve Molamız', lat: 41.0256, lng: 28.9744, memory: 'Saatlerce konuştuğumuz kafe' },
  { name: 'Deniz Kenarı', lat: 41.0439, lng: 29.0094, memory: 'Birlikte gün batımını izledik' },
  { name: 'İlk Dans', lat: 40.9901, lng: 29.0270, memory: 'Unutulmaz gece' },
]

const props = defineProps<{ locations?: MapLocation[] }>()
const items = computed(() => props.locations?.length ? props.locations : defaultLocations)

const mapContainer = ref<HTMLElement | null>(null)
let map: any = null

onMounted(async () => {
  if (!mapContainer.value) return

  const mod: any = await import('leaflet')
  const L = mod.default ?? mod

  map = L.map(mapContainer.value, { scrollWheelZoom: false })
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap &copy; CARTO',
    subdomains: 'abcd',
    maxZoom: 19,
  }).addTo(map)

  const heartIcon = L.divIcon({
    html: '<svg width="28" height="28" viewBox="0 0 24 24" fill="#db2777"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    className: 'heart-marker',
    iconSize: [28, 28],
    iconAnchor: [14, 26],
    popupAnchor: [0, -24],
  })

  const bounds = L.latLngBounds([])
  items.value.forEach((loc) => {
    const marker = L.marker([loc.lat, loc.lng], { icon: heartIcon }).addTo(map)
    const popup = loc.memory
      ? `<strong>${loc.name}</strong><br><span>${loc.memory}</span>`
      : `<strong>${loc.name}</strong>`
    marker.bindPopup(popup)
    bounds.extend([loc.lat, loc.lng])
  })

  if (items.value.length > 1) {
    map.fitBounds(bounds, { padding: [48, 48] })
  } else {
    map.setView([items.value[0].lat, items.value[0].lng], 13)
  }
})

onUnmounted(() => {
  if (map) {
    map.remove()
    map = null
  }
})
</script>

<style>
.heart-marker {
  background: transparent;
  border: none;
}

.heart-marker svg {
  filter: drop-shadow(0 3px 6px rgba(76, 5, 25, 0.35));
}

.leaflet-popup-content-wrapper {
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(76, 5, 25, 0.16);
}

.leaflet-popup-content {
  font-family: 'Inter', sans-serif;
  color: #4c0519;
  font-size: 13px;
  line-height: 1.5;
}

.leaflet-popup-content strong {
  font-family: 'Playfair Display', serif;
  font-size: 15px;
}
</style>
