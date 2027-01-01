# Mezitli Çekici — Web Sitesi

Mersin / Mezitli bölgesinde 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti sunan **Mezitli Çekici** için hazırlanmış statik Nuxt 4 sitesi.

## Teknolojiler

- [Nuxt 4](https://nuxt.com) (statik üretim / `nitro.preset = 'static'`)
- [Vue 3](https://vuejs.org) + Vue Router
- [Tailwind CSS 3](https://tailwindcss.com) (`@nuxtjs/tailwindcss`)
- Google Fonts: Archivo (başlıklar) + IBM Plex Sans (metin) + IBM Plex Mono (etiket ve butonlar)

## Sayfalar

| Yol | Açıklama |
| --- | --- |
| `/` | Ana sayfa: hero, hizmetler, neden biz, nasıl çalışır, hizmet bölgeleri, referans önizleme, SSS |
| `/hizmetler` | 6 hizmet detayı + özel talepler |
| `/hakkimizda` | Kurumsal tanıtım, değerler, istatistikler |
| `/referanslar` | Kategori filtreli galeri + lightbox |
| `/gizlilik-politikasi` | KVKK ve gizlilik politikası |

## Kurulum

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & Yayın

```bash
npm run sitemap  # public/sitemap.xml dosyasını yeniden üretir (build ve generate öncesi otomatik çalışır)
npm run generate # .output/public icinde statik site uretir
npm run preview  # uretim onizlemesi
```

`public/_redirects` dosyası Netlify / Cloudflare Pages gibi platformlarda SPA yönlendirmesi için korunmuştur.

## Sitemap

`scripts/generate-sitemap.mjs` tüm sayfaları ve referans görsellerini içeren `public/sitemap.xml` dosyasını güncel tarihle üretir. `prebuild` ve `pregenerate` kancalarıyla build öncesinde otomatik çalışır; `public/robots.txt` sitemap adresini göstermektedir.

## İçerik Güncelleme

İşletme bilgileri, telefon, hizmetler, hizmet bölgeleri, referanslar ve SSS içeriklerinin tamamı tek dosyada tutulur:

- `utils/site.ts` — telefon, WhatsApp, sosyal medya, hizmetler, ilçeler, referanslar, SSS, değerler
- `nuxt.config.ts` — genel SEO meta etiketleri, Google Fonts ve LocalBusiness (`AutoTowing`) JSON-LD şeması
- `public/image/` — site görselleri (logo artık metin tabanlı `BrandLogo.vue` bileşeniyle gösterilir)
- `public/og-image.jpg` — sosyal medya paylaşım görseli (1200x630)
