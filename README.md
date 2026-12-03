# 1. Yıl Dönümü Web Sitesi 💕

Romantik 1. yıl dönümü için özel hazırlanmış, mobil uyumlu web sitesi.

## Özellikler

- 🔐 PIN girişi (23.11.25)
- 📸 Fotoğraf albümü
- 💌 Romantik zarf mektubu
- 📍 Haritada kalp işaretli lokasyonlar
- 🎁 Seçilebilir kuponlar (Akşam yemeği, Masaj, Kahvaltı, Buz Pateni)
- 🎡 Romantik istekler çarkı

## Teknoloji

- **Frontend:** Nuxt 3 + TypeScript + TailwindCSS
- **Backend:** Supabase (PostgreSQL + Storage)
- **State:** Pinia

## Kurulum

```bash
npm install
npm run dev
```

## Supabase Kurulumu

1. Supabase projesi oluştur
2. `supabase/migrations/001_initial_schema.sql` dosyasını çalıştır
3. `.env` dosyasını `.env.example` üzerinden oluştur
