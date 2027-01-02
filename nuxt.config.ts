import { site, services, districts } from './utils/site'

const SITE_URL = site.domain
const OG_IMAGE = `${SITE_URL}/og-image.jpg`

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutomotiveBusiness',
  '@id': `${SITE_URL}/#business`,
  name: site.name,
  alternateName: site.legalName,
  additionalType: 'https://en.wikipedia.org/wiki/Towing',
  description:
    "Mezitli ve Mersin genelinde 7/24 profesyonel oto çekici, yol yardım ve araç kurtarma hizmeti. Platformlu çekicilerle hasarsız taşıma.",
  url: SITE_URL,
  telephone: site.phone,
  priceRange: '₺₺',
  image: [
    `${SITE_URL}/image/resim1.png`,
    `${SITE_URL}/image/resim2.png`,
    `${SITE_URL}/image/resim4.png`,
    `${SITE_URL}/image/resim5.png`
  ],
  logo: `${SITE_URL}/image/logo.png`,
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
  areaServed: districts.map((district) => ({
    '@type': 'Place',
    name: district.name,
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Mersin' }
  })),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: site.phone,
    contactType: 'customer service',
    areaServed: 'TR',
    availableLanguage: 'Turkish'
  },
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

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: site.name,
  description:
    "Mezitli ve Mersin genelinde 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti.",
  inLanguage: 'tr-TR',
  publisher: { '@id': `${SITE_URL}/#business` }
}

const prerenderRoutes = [
  '/',
  '/hizmetler',
  ...services.map((service) => `/hizmetler/${service.slug}`),
  '/bolgeler',
  ...districts.map((district) => `/bolgeler/${district.slug}`),
  '/hakkimizda',
  '/referanslar',
  '/gizlilik-politikasi'
]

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
            'mezitli çekici, mersin oto kurtarma, mezitli yol yardım, mersin çekici, mersin oto çekici, mersin araç çekme, tarsus çekici, toroslar çekici, yenişehir çekici, akdeniz çekici, erdemli çekici, silifke çekici, anamur çekici, mut çekici, bozyazı çekici, aydıncık çekici, gülnar çekici, çamlıyayla çekici, çekici numarası, 7/24 çekici mersin, acil yol yardım, mersin yol yardım, mersin motosiklet taşıma, mersin kaza kurtarma, mersin lüks araç taşıma, mersin şehirler arası araç taşıma, kuyuluk çekici, davultepe çekici, huzurkent çekici, en yakın çekici'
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
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(websiteSchema)
        }
      ]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: prerenderRoutes
    }
  },

  vite: {
    server: {
      fs: {
        allow: ['..']
      }
    }
  }
})
