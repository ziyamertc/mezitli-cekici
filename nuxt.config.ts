import { site, services, districts } from './utils/site'

const SITE_URL = site.domain
const OG_IMAGE = `${SITE_URL}/og-image.jpg`

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoTowing',
  '@id': `${SITE_URL}/#business`,
  name: site.name,
  alternateName: site.legalName,
  description:
    "Mezitli ve Mersin genelinde 7/24 profesyonel oto çekici, yol yardım ve araç kurtarma hizmeti. Platformlu çekicilerle hasarsız taşıma.",
  url: SITE_URL,
  telephone: site.phone,
  priceRange: '₺₺',
  image: [`${SITE_URL}/image/resim1.png`],
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: site.geo.lat,
    longitude: site.geo.lng
  },
  areaServed: districts.map((name) => ({
    '@type': 'Place',
    name,
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Mersin' }
  })),
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ],
      opens: '00:00',
      closes: '23:59'
    }
  ],
  sameAs: [site.instagram, site.facebook],
  knowsLanguage: 'tr',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Çekici ve Yol Yardım Hizmetleri',
    itemListElement: services.map((service, index) => ({
      '@type': 'Offer',
      position: index + 1,
      itemOffered: {
        '@type': 'Service',
        name: service.title,
        description: service.desc,
        provider: { '@id': `${SITE_URL}/#business` }
      }
    }))
  }
}

export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',

  modules: ['@nuxtjs/tailwindcss'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Mezitli Çekici | 7/24 Oto Kurtarma ve Yol Yardım – Mersin',
      htmlAttrs: {
        lang: 'tr'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            "Mersin ve Mezitli bölgesinde 7/24 profesyonel oto çekici, yol yardım ve araç kurtarma hizmetleri. Platformlu çekici, hasarsız taşıma, hızlı ulaşım. Hemen arayın: 0540 300 30 20."
        },
        {
          name: 'keywords',
          content:
            'mezitli çekici, mersin oto kurtarma, mezitli yol yardım, mersin çekici, tarsus çekici, toroslar çekici, erdemli çekici, silifke çekici, anamur çekici, mut çekici, çekici numarası, 7/24 çekici mersin, acil yol yardım, kuyuluk çekici, davultepe çekici, huzurkent çekici, en yakın çekici, mezitli oto çekici, mersin araç çekme'
        },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'author', content: site.name },
        { name: 'theme-color', content: '#11100D' },

        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: site.name },
        { property: 'og:locale', content: 'tr_TR' },
        {
          property: 'og:title',
          content: 'Mezitli Çekici | 7/24 Oto Kurtarma ve Yol Yardım – Mersin'
        },
        {
          property: 'og:description',
          content:
            "Mezitli ve tüm Mersin'de 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti: 0540 300 30 20."
        },
        { property: 'og:image', content: OG_IMAGE },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:url', content: SITE_URL },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          name: 'twitter:title',
          content: 'Mezitli Çekici | 7/24 Oto Kurtarma ve Yol Yardım'
        },
        {
          name: 'twitter:description',
          content: "Mersin ve ilçelerinde en yakın çekici ve acil yol yardım hizmeti."
        },
        { name: 'twitter:image', content: OG_IMAGE }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'sitemap', type: 'application/xml', title: 'Sitemap', href: '/sitemap.xml' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..900&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&family=Oswald:wght@600;700&display=swap'
        }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(localBusinessSchema)
        }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  nitro: {
    preset: 'static'
  },

  vite: {
    server: {
      fs: {
        allow: ['..']
      }
    }
  }
})
