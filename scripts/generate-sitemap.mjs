import { writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SITE_URL = 'https://mezitlicekici.com'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = resolve(root, 'public', 'sitemap.xml')
const now = new Date()
const lastmod = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, '0'),
  String(now.getDate()).padStart(2, '0')
].join('-')

// Slug listeleri utils/site.ts ile ayni tutulmalidir.
const serviceRoutes = [
  { slug: 'oto-cekici', image: '/image/resim1.png' },
  { slug: 'motosiklet-tasima', image: '/image/resim2.png' },
  { slug: 'yol-yardim', image: '/image/resim8.png' },
  { slug: 'kaza-acil-kurtarma', image: '/image/resim4.png' },
  { slug: 'hassas-luks-tasima', image: '/image/resim5.png' },
  { slug: 'sehirler-arasi-nakil', image: '/image/resim2.png' }
]

const districtSlugs = [
  'mezitli',
  'yenisehir',
  'toroslar',
  'akdeniz',
  'tarsus',
  'erdemli',
  'silifke',
  'anamur',
  'mut',
  'bozyazi',
  'aydincik',
  'gulnar',
  'camliyayla'
]

const routes = [
  {
    path: '/',
    changefreq: 'weekly',
    priority: '1.0',
    images: ['/image/resim1.png', '/image/resim2.png']
  },
  {
    path: '/hizmetler',
    changefreq: 'weekly',
    priority: '0.9'
  },
  ...serviceRoutes.map((service) => ({
    path: `/hizmetler/${service.slug}`,
    changefreq: 'weekly',
    priority: '0.8',
    images: [service.image]
  })),
  {
    path: '/bolgeler',
    changefreq: 'weekly',
    priority: '0.8'
  },
  ...districtSlugs.map((slug) => ({
    path: `/bolgeler/${slug}`,
    changefreq: 'weekly',
    priority: slug === 'mezitli' ? '0.8' : '0.7'
  })),
  {
    path: '/hakkimizda',
    changefreq: 'monthly',
    priority: '0.6'
  },
  {
    path: '/referanslar',
    changefreq: 'weekly',
    priority: '0.7',
    images: [
      '/image/resim1.png',
      '/image/resim2.png',
      '/image/resim3.png',
      '/image/resim4.png',
      '/image/resim5.png',
      '/image/resim6.png',
      '/image/resim7.png',
      '/image/resim8.png'
    ]
  },
  {
    path: '/gizlilik-politikasi',
    changefreq: 'yearly',
    priority: '0.3'
  }
]

const escapeXml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

const urlEntries = routes
  .map((route) => {
    const loc = `${SITE_URL}${route.path}`
    const images = (route.images ?? [])
      .map(
        (image) =>
          `    <image:image>\n      <image:loc>${escapeXml(`${SITE_URL}${image}`)}</image:loc>\n    </image:image>`
      )
      .join('\n')

    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      images,
      '  </url>'
    ]
      .filter(Boolean)
      .join('\n')
  })
  .join('\n\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>
`

writeFileSync(output, sitemap, 'utf8')
console.log(`sitemap.xml generated (${routes.length} urls, lastmod ${lastmod})`)
