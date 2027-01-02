<template>
  <div>
    <PageHero
      eyebrow="Hizmetlerimiz"
      current="Hizmetler"
      path="/hizmetler"
      description="Mersin genelinde farklı araç ve ihtiyaç durumlarına yönelik platformlu çekici ve yol yardım hizmetleri sunuyoruz."
    >
      Çekici ve <span class="text-amber-400">yol yardım</span> hizmetleri
    </PageHero>

    <!-- HİZMET DETAYLARI -->
    <section class="py-16 md:py-24">
      <div class="container-x">
        <div class="border-t border-slate-950/15">
          <article
            v-for="(service, index) in services"
            :id="service.slug"
            :key="service.slug"
            class="grid scroll-mt-28 gap-6 border-b border-slate-950/15 py-10 lg:grid-cols-12 lg:gap-10"
          >
            <div class="lg:col-span-4">
              <span class="font-mono text-[11px] font-medium tracking-[0.18em] text-amber-700">
                Hizmet <span class="num text-[15px]">0{{ index + 1 }}</span>
              </span>
              <h2 class="display mt-3 text-3xl text-slate-950 md:text-4xl">
                {{ service.title }}
              </h2>
              <NuxtLink
                :to="`/hizmetler/${service.slug}`"
                class="mt-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700 transition-colors hover:text-slate-950"
              >
                Hizmet Detayı
                <AppIcon name="arrowRight" size="h-4 w-4" />
              </NuxtLink>
            </div>

            <div class="lg:col-span-8">
              <p class="text-base leading-relaxed text-slate-600">{{ service.desc }}</p>
              <ul class="mt-5 grid gap-x-8 sm:grid-cols-2">
                <li
                  v-for="feature in service.features"
                  :key="feature"
                  class="flex items-center gap-3 border-b border-slate-950/10 py-2.5 text-sm font-medium text-slate-800"
                >
                  <span class="h-px w-3 shrink-0 bg-amber-500" aria-hidden="true"></span>
                  {{ feature }}
                </li>
              </ul>
            </div>
          </article>
        </div>

        <!-- ÖZEL TALEPLER -->
        <div class="mt-16 grid gap-10 border-t-2 border-slate-950 pt-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-5">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              Özel Talepler
            </span>
            <h2 class="display mt-3 text-3xl text-slate-950 md:text-4xl">
              Aradığınız hizmeti bulamadınız mı?
            </h2>
            <p class="mt-4 leading-relaxed text-slate-600">
              Standart hizmetlerimizin dışındaki taşıma ve kurtarma talepleriniz için bize ulaşın; durumunuza
              uygun çözümü ve net fiyatı birlikte belirleyelim.
            </p>

            <div class="mt-6 flex flex-col gap-3 sm:flex-row">
              <a :href="`tel:${site.phone}`" class="btn btn-primary px-7 py-4">
                <AppIcon name="phone" size="h-4 w-4" />
                <span class="num text-[15px]">{{ site.phoneDisplay }}</span>
              </a>
              <a
                :href="whatsappUrl('Merhaba, özel bir taşıma talebim var: ')"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline px-7 py-4"
              >
                <AppIcon name="whatsapp" size="h-4 w-4 text-[#0E7A3C]" />
                WhatsApp'tan Teklif Al
              </a>
            </div>
          </div>

          <ul class="grid gap-0 sm:grid-cols-3 sm:gap-6 lg:col-span-7">
            <li
              v-for="(item, index) in specialRequests"
              :key="item.title"
              class="border-t border-slate-950/15 py-5 sm:border-t-0 sm:border-l sm:border-slate-950/15 sm:pl-5 sm:first:border-l-0 sm:first:pl-0"
            >
              <span class="num text-lg leading-none text-amber-700">
                0{{ index + 1 }}
              </span>
              <h3 class="mt-2 font-display text-lg font-black uppercase leading-tight text-slate-950">
                {{ item.title }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ item.desc }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <StepsSection />
    <CtaBand text="Hizmetlerimiz ve fiyatlar hakkında bilgi almak için bize 7/24 ulaşabilirsiniz. Talebinize uygun çözümü birlikte belirleyelim." />
  </div>
</template>

<script setup lang="ts">
import { site, whatsappUrl, services } from '~/utils/site'

const specialRequests = [
  {
    title: 'Traktör ve Tarım Aracı Taşıma',
    desc: 'Traktör ve ağır ekipmanlarınız için uygun taşıma planlaması yapıyoruz.'
  },
  {
    title: 'Kurumsal Filo & Servis Teslimi',
    desc: 'İşletmeler ve servisler için düzenli araç taşıma desteği sağlıyoruz.'
  },
  {
    title: 'Galeri, Otopark ve Şehir Dışı Teslim',
    desc: 'Aracınızı istediğiniz adrese planlı ve güvenli şekilde ulaştırıyoruz.'
  }
]

const serviceListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${site.domain}/hizmetler#services`,
  name: 'Mezitli Çekici Hizmetleri',
  itemListElement: services.map((service, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    url: `${site.domain}/hizmetler/${service.slug}`,
    item: {
      '@type': 'Service',
      '@id': `${site.domain}/hizmetler/${service.slug}#service`,
      name: service.title,
      description: service.desc,
      serviceType: service.title,
      provider: { '@id': `${site.domain}/#business` },
      areaServed: { '@type': 'State', name: 'Mersin' }
    }
  }))
}

useHead({
  title: 'Hizmetlerimiz | Mezitli Çekici – 7/24 Oto Çekici ve Yol Yardım',
  meta: [
    {
      name: 'description',
      content:
        "Mezitli çekici hizmetleri: oto çekici, motosiklet taşıma, yol yardım, kaza kurtarma, hassas ve lüks araç taşıma, şehirler arası nakliye. 7/24 hizmet: 0540 300 30 20."
    },
    {
      property: 'og:title',
      content: 'Hizmetlerimiz | Mezitli Çekici – 7/24 Oto Çekici ve Yol Yardım'
    },
    {
      property: 'og:description',
      content: 'Oto çekici, yol yardım, motosiklet taşıma, kaza kurtarma ve şehirler arası araç nakli hizmetleri.'
    },
    { property: 'og:url', content: `${site.domain}/hizmetler` },
    { name: 'twitter:title', content: 'Hizmetlerimiz | Mezitli Çekici' }
  ],
  link: [{ rel: 'canonical', href: `${site.domain}/hizmetler` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(serviceListSchema)
    }
  ]
})
</script>
