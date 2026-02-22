// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  
  modules: ['@nuxtjs/tailwindcss'],
  
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Mezitli Çekici - 7/24 Profesyonel Oto Kurtarma',
      htmlAttrs: {
        lang: 'tr'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0' },
        { name: 'description', content: 'Mezitli ve Mersin genelinde 7/24 profesyonel oto çekici, yol yardım ve araç kurtarma hizmetleri. Uygun fiyat, hızlı ulaşım.' },
        { name: 'keywords', content: 'mezitli çekici, mersin oto kurtarma, mezitli yol yardım, çekici numarası' },
        { name: 'robots', content: 'index, follow' },
        { name: 'theme-color', content: '#2563eb' },
        // Open Graph / Sosyal Medya Meta Etiketleri
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Mezitli Çekici - 7/24 Profesyonel Oto Kurtarma' },
        { property: 'og:description', content: 'Mersin Mezitli ve çevresinde en hızlı oto çekici hizmeti. Hasarsız taşıma garantisi.' },
        { property: 'og:image', content: '/image/resim1.png' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        // Font Optimizasyonu
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }
      ]
    },
    // Sayfa geçiş animasyonu ayarı
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  vite: {
    server: {
      fs: {
        allow: ['..']
      }
    }
  },

  nitro: {
    preset: 'static'
  }
})