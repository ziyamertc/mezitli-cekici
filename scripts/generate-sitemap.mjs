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

const routes = [
  {
    path: '/',
    changefreq: 'daily',
    priority: '1.0',
    images: ['/image/resim1.png']
  },
  {
    path: '/hizmetler',
    changefreq: 'weekly',
    priority: '0.9'
  },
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
