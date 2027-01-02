<template>
  <div>
    <PageHero
      eyebrow="Hizmet Bölgeleri"
      current="Hizmet Bölgeleri"
      path="/bolgeler"
      description="Mezitli merkezli hizmetimizle Mersin'in 13 ilçesinde 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti sunuyoruz."
    >
      Mersin genelinde <span class="text-amber-400">hizmet bölgelerimiz</span>
    </PageHero>

    <section class="py-16 md:py-24">
      <div class="container-x">
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-5">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              Mersin Hizmet Ağı
            </span>
            <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
              Merkezden <span class="text-amber-700">tüm ilçelere</span> çekici desteği
            </h2>
            <div class="mt-5 space-y-4 leading-relaxed text-slate-600">
              <p>
                Mezitli merkezli hizmetimizle Mersin'in merkez ilçelerinden Tarsus'a, Erdemli ve Silifke'den
                Anamur'a, Mut ve Çamlıyayla'ya kadar tüm ilçelerde 7/24 oto çekici, yol yardım ve araç kurtarma
                desteği veriyoruz.
              </p>
              <p>
                D400 sahil yolu, Mersin-Adana otoyolu, O-51 ve O-52 bağlantıları ile D715 güzergâhında kalan
                araçlara konumuna göre en uygun çekiciyi yönlendiriyor; şehir içi ve şehirler arası taşıma
                taleplerinizi planlı şekilde karşılıyoruz.
              </p>
            </div>

            <div class="mt-8 border-l-2 border-amber-500 pl-5">
              <p class="field-label">Bize ulaşın</p>
              <p class="mt-1.5 text-lg font-semibold text-slate-950">
                Konumunuzu paylaşın, size en yakın çekiciyi yönlendirelim.
              </p>
              <div class="mt-5 flex flex-col gap-3 sm:flex-row">
                <a :href="`tel:${site.phone}`" class="btn btn-primary px-6 py-3.5">
                  <AppIcon name="phone" size="h-4 w-4" />
                  <span class="num text-[14px]">{{ site.phoneDisplay }}</span>
                </a>
                <a
                  :href="whatsappUrl('Merhaba, bulunduğum bölge için çekici talep ediyorum. Konumum: ')"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-outline px-6 py-3.5"
                >
                  <AppIcon name="whatsapp" size="h-4 w-4 text-[#0E7A3C]" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7">
            <ul class="border-t border-slate-950/15">
              <li
                v-for="(district, index) in districts"
                :key="district.slug"
                class="border-b border-slate-950/15"
              >
                <NuxtLink
                  :to="`/bolgeler/${district.slug}`"
                  class="group grid gap-2 py-5 transition-colors hover:bg-white md:grid-cols-12 md:items-start md:gap-5 md:px-4"
                >
                  <span class="num text-lg leading-none text-amber-700 md:col-span-1">
                    {{ String(index + 1).padStart(2, '0') }}
                  </span>
                  <span class="md:col-span-4">
                    <span class="block font-display text-xl font-black uppercase leading-none text-slate-950 transition-colors group-hover:text-amber-700 md:text-2xl">
                      {{ district.name }}
                    </span>
                    <span class="mt-1.5 block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                      Mersin / {{ district.name }} Çekici
                    </span>
                  </span>
                  <span class="text-sm leading-relaxed text-slate-600 md:col-span-6">
                    {{ district.summary }}
                  </span>
                  <span class="hidden justify-end md:col-span-1 md:flex">
                    <AppIcon
                      name="arrowRight"
                      size="mt-1 h-5 w-5 text-slate-950 transition-transform group-hover:translate-x-1 group-hover:text-amber-700"
                    />
                  </span>
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- HİZMETLER -->
    <section class="border-y border-slate-950/10 bg-white py-16 md:py-24">
      <div class="container-x">
        <div class="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div class="min-w-0 max-w-2xl md:flex-1">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              Hizmetlerimiz
            </span>
            <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
              Tüm bölgelerde <span class="text-amber-700">sunduğumuz hizmetler</span>
            </h2>
          </div>
          <NuxtLink to="/hizmetler" class="btn btn-dark shrink-0 px-6 py-3.5">
            Tüm Hizmetleri Gör
            <AppIcon name="arrowRight" size="h-4 w-4" />
          </NuxtLink>
        </div>

        <ul class="border-t border-slate-950/15">
          <li v-for="service in services" :key="service.slug" class="border-b border-slate-950/15">
            <NuxtLink
              :to="`/hizmetler/${service.slug}`"
              class="group grid gap-2 py-5 transition-colors hover:bg-white md:grid-cols-12 md:items-center md:gap-6 md:px-4"
            >
              <span class="font-display text-xl font-black uppercase leading-tight text-slate-950 transition-colors group-hover:text-amber-700 md:col-span-4 md:text-2xl">
                {{ service.title }}
              </span>
              <span class="text-sm leading-relaxed text-slate-600 md:col-span-7">
                {{ service.desc }}
              </span>
              <span class="hidden justify-end md:col-span-1 md:flex">
                <AppIcon
                  name="arrowRight"
                  size="h-5 w-5 text-slate-950 transition-transform group-hover:translate-x-1 group-hover:text-amber-700"
                />
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <CtaBand text="Mersin'in hangi ilçesinde olursanız olun, 7/24 çekici ve yol yardım talebiniz için bize ulaşabilirsiniz." />
  </div>
</template>

<script setup lang="ts">
import { site, whatsappUrl, districts, services } from '~/utils/site'

const districtListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${site.domain}/bolgeler#districts`,
  name: 'Mezitli Çekici Hizmet Bölgeleri',
  itemListElement: districts.map((district, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    url: `${site.domain}/bolgeler/${district.slug}`,
    name: `${district.name} Çekici`
  }))
}

useHead({
  title: "Hizmet Bölgelerimiz | Mersin İlçeleri – Mezitli Çekici",
  meta: [
    {
      name: 'description',
      content:
        "Mezitli Çekici hizmet bölgeleri: Mezitli, Yenişehir, Toroslar, Akdeniz, Tarsus, Erdemli, Silifke, Anamur, Mut, Bozyazı, Aydıncık, Gülnar ve Çamlıyayla'da 7/24 oto çekici ve yol yardım: 0540 300 30 20."
    },
    {
      property: 'og:title',
      content: "Hizmet Bölgelerimiz | Mersin İlçeleri – Mezitli Çekici"
    },
    {
      property: 'og:description',
      content: "Mersin'in 13 ilçesinde 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti."
    },
    { property: 'og:url', content: `${site.domain}/bolgeler` },
    { name: 'twitter:title', content: 'Hizmet Bölgelerimiz | Mezitli Çekici' }
  ],
  link: [{ rel: 'canonical', href: `${site.domain}/bolgeler` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(districtListSchema)
    }
  ]
})
</script>
