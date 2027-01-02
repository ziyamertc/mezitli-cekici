<template>
  <div>
    <!-- HERO -->
    <section class="relative bg-slate-950 text-white">
      <div class="container-x py-12 md:py-16 lg:py-20">
        <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-7">
            <p class="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-amber-400">
              <span class="hazard-sm h-2.5 w-8" aria-hidden="true"></span>
              7/24 Acil Çekici / Mezitli — Mersin
            </p>

            <h1 class="display mt-6 text-[34px] text-white min-[360px]:text-[40px] sm:text-[54px] lg:text-[62px] xl:text-[72px]">
              7/24 çekici ve<br />{{ ' ' }}
              <span class="text-amber-400">yol yardım</span> hizmeti
            </h1>

            <p class="mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Mezitli merkezli hizmetimizle Mersin'in tüm ilçelerinde oto çekici, yol yardım ve araç kurtarma
              desteği sunuyoruz. Aracınız, platformlu çekicimizle hasarsız taşıma prensibi doğrultusunda
              belirlediğiniz noktaya ulaştırılır.
            </p>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <a :href="`tel:${site.phone}`" class="btn btn-primary px-7 py-4 text-sm">
                <AppIcon name="phone" size="h-4 w-4" />
                <span class="num text-[15px]">{{ site.phoneDisplay }}</span>
              </a>
              <a
                :href="whatsappUrl('Merhaba, yolda kaldım. Konumum: ')"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-light-outline px-7 py-4 text-sm"
              >
                <AppIcon name="whatsapp" size="h-5 w-5 text-[#25D366]" />
                WhatsApp'tan Yaz
              </a>
            </div>

            <ul class="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/60">
              <li v-for="(item, index) in heroTrust" :key="item" class="flex items-center gap-3">
                <span v-if="index > 0" class="text-amber-500" aria-hidden="true">/</span>
                {{ item }}
              </li>
            </ul>
          </div>

          <div class="lg:col-span-5">
            <div class="relative border-l-2 border-amber-500 pl-3 sm:pl-4">
              <div class="aspect-[4/3] overflow-hidden bg-slate-900 sm:aspect-[5/4] lg:aspect-[4/5]">
                <img
                  src="/image/resim1.png"
                  alt="Mezitli Çekici platformlu çekici aracıyla lüks otomobili taşıyor"
                  width="541"
                  height="622"
                  fetchpriority="high"
                  class="h-full w-full object-cover"
                />
              </div>
              <div class="flex items-center justify-between gap-4 pt-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/60">
                <span>Saha / Mezitli, Mersin</span>
                <span class="text-amber-400">Platformlu Çekici</span>
              </div>
            </div>
          </div>
        </div>

        <!-- İstatistikler -->
        <dl class="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-8 lg:grid-cols-4">
          <div v-for="stat in stats" :key="stat.label" class="flex flex-col">
            <dt class="order-2 mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 md:text-[11px]">
              {{ stat.label }}
            </dt>
            <dd class="order-1 font-display text-3xl font-black leading-none text-white md:text-4xl">
              {{ stat.value }}
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- HİZMETLER -->
    <section class="py-16 md:py-24">
      <div class="container-x">
        <div class="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div class="min-w-0 max-w-2xl md:flex-1">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              <span><span class="num text-[13px]">01</span> / Hizmetlerimiz</span>
            </span>
            <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
              Mersin genelinde <span class="text-amber-700">sunduğumuz hizmetler</span>
            </h2>
          </div>
          <NuxtLink to="/hizmetler" class="btn btn-dark shrink-0 px-6 py-3.5">
            Tüm Hizmetleri Gör
            <AppIcon name="arrowRight" size="h-4 w-4" />
          </NuxtLink>
        </div>

        <div class="border-t border-slate-950/15">
          <NuxtLink
            v-for="(service, index) in services"
            :key="service.slug"
            :to="`/hizmetler/${service.slug}`"
            class="group grid gap-3 border-b border-slate-950/15 py-6 transition-colors hover:bg-white md:grid-cols-12 md:items-start md:gap-6 md:px-4 md:py-7"
          >
            <div class="flex items-center md:col-span-1">
              <span class="num text-lg leading-none text-amber-700">
                0{{ index + 1 }}
              </span>
            </div>

            <div class="md:col-span-4">
              <h3 class="font-display text-2xl font-black uppercase leading-[0.95] tracking-tight text-slate-950 transition-colors group-hover:text-amber-700 md:text-[26px]">
                {{ service.title }}
              </h3>
            </div>

            <div class="md:col-span-6">
              <p class="text-sm leading-relaxed text-slate-600">{{ service.desc }}</p>
              <ul class="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-slate-500">
                <li
                  v-for="(feature, featureIndex) in service.features.slice(0, 3)"
                  :key="feature"
                  class="flex items-center gap-2.5"
                >
                  <span v-if="featureIndex > 0" class="text-amber-600" aria-hidden="true">/</span>
                  {{ feature }}
                </li>
              </ul>
            </div>

            <div class="hidden justify-end md:col-span-1 md:flex">
              <AppIcon
                name="arrowRight"
                size="mt-1 h-5 w-5 text-slate-950 transition-transform group-hover:translate-x-1 group-hover:text-amber-700"
              />
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- NEDEN BİZ -->
    <section class="border-y border-slate-950/10 bg-white py-16 md:py-24">
      <div class="container-x">
        <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div class="order-2 lg:order-1">
            <div class="aspect-[4/3] overflow-hidden bg-slate-100">
              <img
                src="/image/resim2.png"
                alt="Mezitli Çekici çekici aracı gün batımında otomobil taşıyor"
                width="538"
                height="384"
                loading="lazy"
                class="h-full w-full object-cover"
              />
            </div>
            <div class="flex items-center justify-between gap-4 border-b border-slate-950/15 pt-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
              <span>Saha Notu</span>
              <span>Mezitli / Mersin</span>
            </div>
          </div>

          <div class="order-1 lg:order-2">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              <span><span class="num text-[13px]">02</span> / Neden Mezitli Çekici?</span>
            </span>
            <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
              Çalışma <span class="text-amber-700">ilkelerimiz</span>
            </h2>
            <p class="mt-5 leading-relaxed text-slate-600">
              Mezitli merkezli yapımızla aracınızın bulunduğu noktaya en kısa sürede ulaşmayı hedefliyor, durumu
              yerinde değerlendirerek size uygun çözümü sunuyoruz. Binek, ticari veya motosiklet fark etmeksizin
              her araç, hasarsız taşıma prensibiyle özenle taşınır.
            </p>

            <ul class="mt-9 grid gap-x-8 sm:grid-cols-2">
              <li v-for="(value, index) in values" :key="value.title" class="border-t border-slate-950/15 py-5">
                <span class="num text-lg leading-none text-amber-700">
                  0{{ index + 1 }}
                </span>
                <h3 class="mt-2 font-display text-xl font-black uppercase leading-none text-slate-950">
                  {{ value.title }}
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ value.desc }}</p>
              </li>
            </ul>

            <div class="mt-8">
              <NuxtLink to="/hakkimizda" class="btn btn-dark px-6 py-3.5">
                Bizi Daha Yakından Tanıyın
                <AppIcon name="arrowRight" size="h-4 w-4" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- NASIL ÇALIŞIR -->
    <StepsSection />

    <!-- HİZMET BÖLGELERİ -->
    <section class="py-16 md:py-24">
      <div class="container-x">
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div class="lg:col-span-5">
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              <span><span class="num text-[13px]">03</span> / Hizmet Bölgelerimiz</span>
            </span>
            <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
              Mersin genelinde <span class="text-amber-700">hizmet bölgelerimiz</span>
            </h2>
            <p class="mt-5 leading-relaxed text-slate-600">
              Mezitli merkez olmak üzere Mersin'in tüm ilçelerine 7/24 çekici ve yol yardım hizmeti veriyoruz.
              Şehirler arası araç nakli talepleriniz için de bize ulaşabilirsiniz.
            </p>
            <p class="mt-4 leading-relaxed text-slate-600">
              D400 sahil yolu, Mersin-Adana otoyolu, O-51 ve O-52 bağlantıları ile D715 güzergâhında kalan
              araçlara konumuna göre en uygun çekici yönlendirilir. İlçenize ait hizmet detaylarını
              <NuxtLink to="/bolgeler" class="font-semibold text-amber-700 underline decoration-amber-500/50 underline-offset-2 hover:text-slate-950">
                hizmet bölgeleri
              </NuxtLink>
              sayfasından inceleyebilirsiniz.
            </p>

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
                <NuxtLink to="/hizmetler" class="btn btn-outline px-6 py-3.5">
                  Hizmetleri İncele
                </NuxtLink>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7">
            <ul class="grid grid-cols-2 gap-x-8 border-t border-slate-950/15 sm:grid-cols-3">
              <li
                v-for="district in districts"
                :key="district.slug"
                class="border-b border-slate-950/10 py-3.5"
              >
                <NuxtLink
                  :to="`/bolgeler/${district.slug}`"
                  class="inline-flex items-center gap-2.5 font-display text-lg font-bold uppercase tracking-wide text-slate-900 transition-colors hover:text-amber-700"
                >
                  <span class="h-px w-3 shrink-0 bg-amber-500" aria-hidden="true"></span>
                  {{ district.name }}
                </NuxtLink>
              </li>
            </ul>

            <div class="mt-8">
              <h3 class="field-label">Mezitli'de öne çıkan noktalar</h3>
              <p class="mt-3 font-mono text-[12px] leading-relaxed text-slate-600">
                <template v-for="(place, index) in neighborhoods" :key="place">
                  <span v-if="index > 0" class="mx-2 text-amber-600" aria-hidden="true">/</span>
                  <span class="whitespace-nowrap">{{ place }}</span>{{ ' ' }}
                </template>
              </p>
              <NuxtLink
                to="/bolgeler"
                class="mt-5 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700 transition-colors hover:text-slate-950"
              >
                Tüm Hizmet Bölgeleri
                <AppIcon name="arrowRight" size="h-4 w-4" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- REFERANSLAR ÖNİZLEME -->
    <section class="bg-slate-950 py-16 text-white md:py-24">
      <div class="container-x">
        <div class="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div class="min-w-0 max-w-2xl md:flex-1">
            <span class="eyebrow text-amber-400">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              <span><span class="num text-[13px]">04</span> / Sahadan Kareler</span>
            </span>
            <h2 class="display mt-3 text-[24px] text-white sm:text-4xl md:text-[38px] lg:text-5xl">
              Tamamlanan <span class="text-amber-400">çalışmalarımız</span>
            </h2>
          </div>
          <NuxtLink to="/referanslar" class="btn btn-light-outline shrink-0 px-6 py-3.5">
            Tüm Referanslar
            <AppIcon name="arrowRight" size="h-4 w-4" />
          </NuxtLink>
        </div>

        <div class="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          <NuxtLink
            v-for="work in featuredWorks"
            :key="work.image"
            to="/referanslar"
            class="group block"
          >
            <div class="aspect-[4/3] overflow-hidden bg-slate-900">
              <img
                :src="work.image"
                :alt="work.title"
                width="508"
                height="401"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <p class="mt-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-amber-400">
              {{ work.category }}
            </p>
            <h3 class="mt-1.5 font-display text-xl font-black uppercase leading-[0.95] text-white transition-colors group-hover:text-amber-400">
              {{ work.title }}
            </h3>
            <p class="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
              {{ work.location }}
            </p>
          </NuxtLink>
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
              <span><span class="num text-[13px]">05</span> / Bilgilendirme</span>
            </span>
            <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
              Sıkça sorulan <span class="text-amber-700">sorular</span>
            </h2>
            <p class="mt-5 leading-relaxed text-slate-600">
              Çekici çağırmadan önce aklınıza takılan soruların cevaplarını burada topladık.
              Cevabını bulamadığınız bir konu olursa bize her saat ulaşabilirsiniz.
            </p>

            <div class="mt-8 border-t border-slate-950/15 pt-6">
              <p class="field-label">Sorunuz mu var?</p>
              <p class="mt-2 font-display text-2xl font-black uppercase leading-none text-slate-950">
                7/24 telefonla bize ulaşın
              </p>
              <div class="mt-5 flex flex-col gap-3 sm:flex-row">
                <a :href="`tel:${site.phone}`" class="btn btn-primary px-6 py-3.5">
                  <AppIcon name="phone" size="h-4 w-4" />
                  Hemen Ara
                </a>
                <a
                  :href="whatsappUrl('Merhaba, bir sorum var: ')"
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
            <FaqAccordion :items="faqs" />
          </div>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<script setup lang="ts">
import {
  site,
  whatsappUrl,
  services,
  values,
  districts,
  neighborhoods,
  works,
  faqs,
  stats,
  heroTrust
} from '~/utils/site'

const featuredWorks = works.slice(0, 4)

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a
    }
  }))
}

useHead({
  title: 'Mezitli Çekici | 7/24 Oto Kurtarma ve Yol Yardım – Mersin',
  meta: [
    {
      name: 'description',
      content:
        "Mersin genelinde 7/24 acil çekici ve oto kurtarma hizmeti. Mezitli, Toroslar, Yenişehir, Akdeniz, Tarsus, Erdemli, Silifke, Anamur ve Mut'ta hızlı yol yardım, araç çekme ve en yakın çekici: 0540 300 30 20."
    },
    { property: 'og:title', content: 'Mezitli Çekici | 7/24 Oto Kurtarma ve Yol Yardım – Mersin' },
    {
      property: 'og:description',
      content: "Mezitli, Toroslar, Yenişehir ve tüm Mersin ilçelerinde hızlı ve güvenilir çekici hizmeti."
    },
    { property: 'og:url', content: site.domain },
    { name: 'twitter:title', content: 'Mezitli Çekici – 7/24 Oto Kurtarma' },
    { name: 'twitter:description', content: "Mersin ve tüm ilçelerinde en yakın çekici ve acil yol yardım hizmeti." }
  ],
  link: [{ rel: 'canonical', href: site.domain }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(faqSchema)
    }
  ]
})
</script>
