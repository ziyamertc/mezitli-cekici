// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  
  modules: ['@nuxtjs/tailwindcss'],
  
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Mezitli Çekici - 7/24 Profesyonel Oto Kurtarma | Mersin',
      htmlAttrs: {
        lang: 'tr'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0' },
        { name: 'description', content: 'Mersin ve Mezitli bölgesinde 7/24 profesyonel oto çekici, yol yardım ve araç kurtarma hizmetleri. Uygun fiyat, hızlı ulaşım.' },
        { name: 'keywords', content: 'mezitli çekici, mersin oto kurtarma, mezitli yol yardım, tarsus çekici, toroslar çekici, erdemli çekici, silifke çekici, anamur çekici, mut çekici, çekici numarası, 7/24 çekici mersin, acil yol yardım' },
        { name: 'robots', content: 'index, follow' },
        { name: 'theme-color', content: '#2563eb' },

        // Open Graph / Sosyal Medya Meta Etiketleri
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Mezitli Çekici - 7/24 Profesyonel Oto Kurtarma | Mersin' },
        { property: 'og:description', content: 'Mersin Mezitli ve çevresinde en hızlı oto çekici ve yol yardım hizmeti. Hasarsız taşıma garantisi.' },
        { property: 'og:image', content: '/image/logo.png' },
        { property: 'og:url', content: 'https://mezitlicekici.com' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Mezitli Çekici – 7/24 Oto Kurtarma' },
        { name: 'twitter:description', content: 'Mersin ve ilçelerinde en yakın çekici ve acil yol yardım hizmeti.' },
        { name: 'twitter:image', content: '/image/logo.png' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }
      ],
      // JSON-LD: Yerel İşletme Schema
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Mezitli Çekici",
            "image": "https://mezitlicekici.com/image/logo.png",
            "@id": "https://mezitlicekici.com",
            "url": "https://mezitlicekici.com",
            "telephone": "+905403003020",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Mersin",
              "addressCountry": "TR"
            },
            "areaServed": [
              "Mezitli",
              "Toroslar",
              "Yenişehir",
              "Akdeniz",
              "Tarsus",
              "Erdemli",
              "Silifke",
              "Anamur",
              "Mut",
              "Bozyazı",
              "Aydıncık",
              "Gülnar",
              "Çamlıyayla"
            ],
            "openingHours": "Mo-Su 00:00-23:59",
            "description": "Mersin ve çevresinde 7/24 oto kurtarma, yol yardım ve çekici hizmetleri sunan güvenilir işletme."
          })
        }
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