// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  devServer: {
    host: '0.0.0.0',
    port: 3000,
  },

  modules: [
    '@nuxtjs/tailwindcss',
  ],

  css: [
    'leaflet/dist/leaflet.css',
  ],

  runtimeConfig: {
    public: {
      supabaseUrl: process.env.NUXT_PUBLIC_SUPABASE_URL || '',
      supabaseAnonKey: process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY || '',
    }
  },

  tailwindcss: {
    cssPath: './assets/css/main.css',
    config: {
      content: [
        './app/components/**/*.{vue,js,ts}',
        './app/layouts/**/*.vue',
        './app/pages/**/*.{vue,js,ts}',
        './app/plugins/**/*.{js,ts}',
        './app/app.vue',
        './app/error.vue',
      ],
    },
  },

  imports: {
    dirs: ['stores']
  },

  app: {
    head: {
      title: 'Bizim Hikâyemiz',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#db2777' },
        { name: 'description', content: 'Birlikte geçen her gün, yeni bir anı.' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap', rel: 'stylesheet' },
      ]
    }
  }
})
