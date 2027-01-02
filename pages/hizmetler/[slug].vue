<template>
  <div>
    <PageHero
      eyebrow="Hizmetlerimiz"
      :current="service.title"
      parent-name="Hizmetler"
      parent-path="/hizmetler"
      :path="pagePath"
      :description="service.intro"
    >
      {{ h1Parts[0] }}<span v-if="h1Parts.length === 2" class="text-amber-400">{{ service.highlight }}</span>{{ h1Parts[1] || '' }}
    </PageHero>

    <!-- HİZMET DETAYI -->
    <section class="py-16 md:py-24">
      <div class="container-x">
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-8">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              Hizmet Detayı
            </span>
            <h2 class="display mt-3 text-[28px] text-slate-950 sm:text-4xl">
              {{ service.title }} <span class="text-amber-700">hakkında</span>
            </h2>

            <div class="mt-6 space-y-5 leading-relaxed text-slate-600">
              <p
                v-for="paragraph in service.details"
                :key="paragraph"
                class="text-base leading-relaxed text-slate-600"
              >
                {{ paragraph }}
              </p>
            </div>

            <h3 class="mt-10 font-display text-2xl font-black uppercase leading-none text-slate-950">
              Hizmet kapsamı
            </h3>
            <ul class="mt-5 grid gap-x-8 border-t border-slate-950/15 sm:grid-cols-2">
              <li
                v-for="feature in service.features"
                :key="feature"
                class="flex items-center gap-3 border-b border-slate-950/10 py-3 text-sm font-medium text-slate-800"
              >
                <span class="h-px w-3 shrink-0 bg-amber-500" aria-hidden="true"></span>
                {{ feature }}
              </li>
            </ul>
          </div>

          <aside class="lg:col-span-4">
            <div class="relative border-l-2 border-amber-500 pl-3 sm:pl-4">
              <div class="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  :src="service.image"
                  :alt="service.imageAlt"
                  width="541"
                  height="406"
                  loading="lazy"
                  class="h-full w-full object-cover"
                />
              </div>
              <div class="flex items-center justify-between gap-4 border-b border-slate-950/15 pt-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                <span>Mezitli / Mersin</span>
                <span class="text-amber-700">7/24 Hizmet</span>
              </div>
            </div>

            <div class="mt-8 border-t-2 border-slate-950 pt-6">
              <p class="field-label">Hemen bilgi alın</p>
              <p class="mt-2 font-display text-2xl font-black uppercase leading-none text-slate-950">
                {{ service.title }}
              </p>
              <p class="mt-3 text-sm leading-relaxed text-slate-600">
                Konumunuzu ve araç durumunuzu paylaşın; size en yakın çekiciyi yönlendirelim.
              </p>
              <div class="mt-5 flex flex-col gap-3">
                <a :href="`tel:${site.phone}`" class="btn btn-primary px-6 py-3.5">
                  <AppIcon name="phone" size="h-4 w-4" />
                  <span class="num text-[14px]">{{ site.phoneDisplay }}</span>
                </a>
                <a
                  :href="whatsappUrl(`${service.title} hakkında bilgi almak istiyorum.`)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-outline px-6 py-3.5"
                >
                  <AppIcon name="whatsapp" size="h-4 w-4 text-[#0E7A3C]" />
                  WhatsApp'tan Yaz
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- HİZMET BÖLGELERİ VE DİĞER HİZMETLER -->
    <section class="border-y border-slate-950/10 bg-white py-16 md:py-24">
      <div class="container-x">
        <div class="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-7">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              Hizmet Ağı
            </span>
            <h2 class="display mt-3 text-[28px] text-slate-950 sm:text-4xl">
              Mersin genelinde <span class="text-amber-700">hizmet bölgelerimiz</span>
            </h2>
            <p class="mt-4 leading-relaxed text-slate-600">
              Mezitli merkezli hizmetimizle Mersin'in tüm ilçelerinde bu hizmeti sunuyoruz. Bölgenize ait detaylar
              için ilçe sayfasını inceleyebilirsiniz.
            </p>
            <ul class="mt-6 grid grid-cols-2 gap-x-8 border-t border-slate-950/15 sm:grid-cols-3">
              <li
                v-for="district in districts"
                :key="district.slug"
                class="border-b border-slate-950/10 py-3"
              >
                <NuxtLink
                  :to="`/bolgeler/${district.slug}`"
                  class="group inline-flex items-center gap-2.5 font-display text-lg font-bold uppercase tracking-wide text-slate-900 transition-colors hover:text-amber-700"
                >
                  <span class="h-px w-3 shrink-0 bg-amber-500" aria-hidden="true"></span>
                  {{ district.name }}
                </NuxtLink>
              </li>
            </ul>
            <div class="mt-6">
              <NuxtLink to="/bolgeler" class="btn btn-dark px-6 py-3.5">
                Tüm Hizmet Bölgeleri
                <AppIcon name="arrowRight" size="h-4 w-4" />
              </NuxtLink>
            </div>
          </div>

          <div class="lg:col-span-5">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              Diğer Hizmetler
            </span>
            <h2 class="display mt-3 text-[28px] text-slate-950 sm:text-4xl">
              Diğer <span class="text-amber-700">hizmetlerimiz</span>
            </h2>
            <ul class="mt-6 border-t border-slate-950/15">
              <li
                v-for="other in otherServices"
                :key="other.slug"
                class="border-b border-slate-950/10"
              >
                <NuxtLink
                  :to="`/hizmetler/${other.slug}`"
                  class="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-amber-700"
                >
                  <span class="font-display text-xl font-black uppercase leading-none text-slate-950 transition-colors group-hover:text-amber-700">
                    {{ other.title }}
                  </span>
                  <AppIcon
                    name="arrowRight"
                    size="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-amber-700"
                  />
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- SSS -->
    <section class="py-16 md:py-24">
      <div class="container-x">
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-5">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              Bilgilendirme
            </span>
            <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
              {{ service.title }} <span class="text-amber-700">hakkında sıkça sorulanlar</span>
            </h2>
            <p class="mt-5 leading-relaxed text-slate-600">
              Bu hizmetle ilgili aklınıza takılan soruların cevaplarını burada topladık. Cevabını bulamadığınız bir
              konu olursa bize her saat ulaşabilirsiniz.
            </p>
          </div>

          <div class="lg:col-span-7">
            <FaqAccordion :items="service.faq" />
          </div>
        </div>
      </div>
    </section>

    <CtaBand :text="`${service.title} talebiniz için Mezitli ve tüm Mersin genelinde 7/24 ulaşabilirsiniz.`" />
  </div>
</template>

<script setup lang="ts">
import { site, whatsappUrl, services, districts, getService } from '~/utils/site'

const route = useRoute()
const slug = String(route.params.slug)
const service = getService(slug)

if (!service) {
  throw createError({ statusCode: 404, statusMessage: 'Hizmet bulunamadı' })
}

const pagePath = `/hizmetler/${service.slug}`
const pageUrl = `${site.domain}${pagePath}`
const h1Parts = service.h1.split(service.highlight)
const otherServices = services.filter((item) => item.slug !== service.slug)

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${pageUrl}#service`,
  name: service.title,
  serviceType: service.title,
  description: service.seoDescription,
  url: pageUrl,
  image: `${site.domain}${service.image}`,
  provider: { '@id': `${site.domain}/#business` },
  areaServed: districts.map((district) => ({
    '@type': 'AdministrativeArea',
    name: `${district.name}, Mersin`
  }))
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${pageUrl}#faq`,
  mainEntity: service.faq.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a
    }
  }))
}

useHead({
  title: service.seoTitle,
  meta: [
    { name: 'description', content: service.seoDescription },
    { property: 'og:title', content: service.seoTitle },
    { property: 'og:description', content: service.seoDescription },
    { property: 'og:url', content: pageUrl },
    { property: 'og:image', content: `${site.domain}${service.image}` },
    { property: 'og:image:alt', content: service.imageAlt },
    { name: 'twitter:title', content: service.seoTitle },
    { name: 'twitter:description', content: service.seoDescription },
    { name: 'twitter:image', content: `${site.domain}${service.image}` }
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
