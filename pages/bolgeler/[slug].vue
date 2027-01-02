<template>
  <div>
    <PageHero
      eyebrow="Hizmet Bölgesi"
      :current="`${district.name} Çekici`"
      parent-name="Hizmet Bölgeleri"
      parent-path="/bolgeler"
      :path="pagePath"
      :description="district.intro"
    >
      {{ h1Parts[0] }}<span class="text-amber-400">{{ district.name }} çekici</span>{{ h1Parts[1] || '' }}
    </PageHero>

    <!-- BÖLGE DETAYI -->
    <section class="py-16 md:py-24">
      <div class="container-x">
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-8">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              {{ district.name }} / Mersin
            </span>
            <h2 class="display mt-3 text-[28px] text-slate-950 sm:text-4xl">
              {{ district.name }} bölgesinde <span class="text-amber-700">çekici ve yol yardım</span>
            </h2>

            <div class="mt-6 space-y-5">
              <p
                v-for="paragraph in district.paragraphs"
                :key="paragraph"
                class="text-base leading-relaxed text-slate-600"
              >
                {{ paragraph }}
              </p>
            </div>

            <h3 class="mt-10 font-display text-2xl font-black uppercase leading-none text-slate-950">
              Öne çıkan noktalar
            </h3>
            <ul class="mt-5 grid gap-x-8 border-t border-slate-950/15 sm:grid-cols-2">
              <li
                v-for="place in district.places"
                :key="place"
                class="flex items-center gap-3 border-b border-slate-950/10 py-3 text-sm font-medium text-slate-800"
              >
                <span class="h-px w-3 shrink-0 bg-amber-500" aria-hidden="true"></span>
                {{ place }}
              </li>
            </ul>

            <h3 class="mt-10 font-display text-2xl font-black uppercase leading-none text-slate-950">
              {{ district.name }} bölgesinde sunduğumuz hizmetler
            </h3>
            <ul class="mt-5 border-t border-slate-950/15">
              <li v-for="service in services" :key="service.slug" class="border-b border-slate-950/10">
                <NuxtLink
                  :to="`/hizmetler/${service.slug}`"
                  class="group grid gap-2 py-4 transition-colors sm:grid-cols-12 sm:items-start sm:gap-6"
                >
                  <span class="font-display text-xl font-black uppercase leading-none text-slate-950 transition-colors group-hover:text-amber-700 sm:col-span-4">
                    {{ service.title }}
                  </span>
                  <span class="text-sm leading-relaxed text-slate-600 sm:col-span-7">
                    {{ service.desc }}
                  </span>
                  <span class="hidden justify-end sm:col-span-1 sm:flex">
                    <AppIcon
                      name="arrowRight"
                      size="mt-1 h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-amber-700"
                    />
                  </span>
                </NuxtLink>
              </li>
            </ul>
          </div>

          <aside class="lg:col-span-4">
            <div class="border-t-2 border-slate-950 pt-6">
              <p class="field-label">{{ district.name }} çekici hattı</p>
              <p class="mt-2 font-display text-2xl font-black uppercase leading-none text-slate-950">
                7/24 arayın veya yazın
              </p>
              <p class="mt-3 text-sm leading-relaxed text-slate-600">
                Aracınızın konumunu ve durumunu paylaşın; {{ district.name }} ve çevresine en uygun çekici
                yönlendirilsin.
              </p>
              <div class="mt-5 flex flex-col gap-3">
                <a :href="`tel:${site.phone}`" class="btn btn-primary px-6 py-3.5">
                  <AppIcon name="phone" size="h-4 w-4" />
                  <span class="num text-[14px]">{{ site.phoneDisplay }}</span>
                </a>
                <a
                  :href="whatsappUrl(`Merhaba, ${district.name} bölgesinde yolda kaldım. Konumum: `)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-outline px-6 py-3.5"
                >
                  <AppIcon name="whatsapp" size="h-4 w-4 text-[#0E7A3C]" />
                  WhatsApp'tan Yaz
                </a>
              </div>
            </div>

            <div class="mt-8 border-t border-slate-950/15 pt-6">
              <p class="field-label">Diğer hizmet bölgeleri</p>
              <ul class="mt-4 grid grid-cols-2 gap-x-6">
                <li
                  v-for="other in otherDistricts"
                  :key="other.slug"
                  class="border-b border-slate-950/10 py-2.5"
                >
                  <NuxtLink
                    :to="`/bolgeler/${other.slug}`"
                    class="font-display text-base font-bold uppercase tracking-wide text-slate-900 transition-colors hover:text-amber-700"
                  >
                    {{ other.name }}
                  </NuxtLink>
                </li>
              </ul>
              <NuxtLink
                to="/bolgeler"
                class="mt-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700 transition-colors hover:text-slate-950"
              >
                Tüm Hizmet Bölgeleri
                <AppIcon name="arrowRight" size="h-4 w-4" />
              </NuxtLink>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- SSS -->
    <section class="border-y border-slate-950/10 bg-white py-16 md:py-24">
      <div class="container-x">
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-5">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              Bilgilendirme
            </span>
            <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
              {{ district.name }} çekici <span class="text-amber-700">sıkça sorulan sorular</span>
            </h2>
            <p class="mt-5 leading-relaxed text-slate-600">
              {{ district.name }} bölgesinde çekici ve yol yardım hizmeti almadan önce merak edilen soruların
              cevaplarını burada topladık.
            </p>
          </div>

          <div class="lg:col-span-7">
            <FaqAccordion :items="district.faq" />
          </div>
        </div>
      </div>
    </section>

    <CtaBand :text="`${district.name} ve tüm Mersin genelinde 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti için bize ulaşabilirsiniz.`" />
  </div>
</template>

<script setup lang="ts">
import { site, whatsappUrl, services, districts, getDistrict } from '~/utils/site'

const route = useRoute()
const slug = String(route.params.slug)
const district = getDistrict(slug)

if (!district) {
  throw createError({ statusCode: 404, statusMessage: 'Bölge bulunamadı' })
}

const pagePath = `/bolgeler/${district.slug}`
const pageUrl = `${site.domain}${pagePath}`
const h1 = `${district.name} çekici ve 7/24 yol yardım hizmeti`
const h1Parts = h1.split(`${district.name} çekici`)
const otherDistricts = districts.filter((item) => item.slug !== district.slug)

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${pageUrl}#service`,
  name: `${district.name} Çekici ve Yol Yardım`,
  serviceType: 'Oto Çekici ve Yol Yardım',
  description: district.seoDescription,
  url: pageUrl,
  provider: { '@id': `${site.domain}/#business` },
  areaServed: {
    '@type': 'AdministrativeArea',
    name: `${district.name}, Mersin`
  }
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${pageUrl}#faq`,
  mainEntity: district.faq.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a
    }
  }))
}

useHead({
  title: district.seoTitle,
  meta: [
    { name: 'description', content: district.seoDescription },
    { property: 'og:title', content: district.seoTitle },
    { property: 'og:description', content: district.seoDescription },
    { property: 'og:url', content: pageUrl },
    { name: 'twitter:title', content: district.seoTitle },
    { name: 'twitter:description', content: district.seoDescription }
  ],
  link: [{ rel: 'canonical', href: pageUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(serviceSchema)
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(faqSchema)
    }
  ]
})
</script>
