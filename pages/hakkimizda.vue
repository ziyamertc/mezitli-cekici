<template>
  <div>
    <PageHero
      eyebrow="Kurumsal"
      current="Hakkımızda"
      path="/hakkimizda"
      description="Mezitli merkezli hizmet anlayışımız; modern ekipmanımız ve bölge bilgimizle Mersin genelinde 7/24 oto çekici ve yol yardım desteği sunar."
    >
      Mezitli merkezli <span class="text-amber-400">çekici ve yol yardım</span> hizmeti
    </PageHero>

    <!-- BİZ KİMİZ -->
    <section class="py-16 md:py-24">
      <div class="container-x">
        <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div class="aspect-[4/3] overflow-hidden bg-slate-100">
              <img
                src="/image/resim6.png"
                alt="Mezitli Çekici aracı servis içinde bakım platformunda"
                width="511"
                height="468"
                class="h-full w-full object-cover"
              />
            </div>
            <div class="flex items-center justify-between gap-4 border-b border-slate-950/15 pt-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
              <span>Hasarsız Taşıma</span>
              <span>Önceliğimiz her zaman aracınız</span>
            </div>
          </div>

          <div>
            <span class="eyebrow">
              <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
              <span><span class="num text-[13px]">01</span> / Biz Kimiz?</span>
            </span>
            <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
              Mersin genelinde <span class="text-amber-700">hizmet yaklaşımımız</span>
            </h2>

            <div class="mt-6 space-y-5 leading-relaxed text-slate-600">
              <p>
                Mezitli Çekici, Mersin ve çevre ilçelerde 7/24 oto kurtarma ve yol yardım hizmeti sunan yerel bir
                işletmedir. Her çağrıyı bir güvenlik sorumluluğu olarak değerlendiriyor, süreci şeffaf şekilde
                yönetiyoruz.
              </p>
              <p>
                Platformlu çekicilerimiz ve profesyonel ekipmanlarımızla Mezitli'nin her noktasına hızla ulaşıyor;
                aracınızı en uygun yöntemle, hasarsız taşıma prensibi doğrultusunda hedefe ulaştırıyoruz.
              </p>
              <blockquote class="border-l-2 border-amber-500 pl-5 text-base font-medium leading-relaxed text-slate-800">
                "Binek, ticari veya motosiklet fark etmeksizin tüm araçlar, hasarsız taşıma prensibiyle hedeflenen
                noktaya güvenle ulaştırılır."
              </blockquote>
            </div>

            <ul class="mt-8 grid gap-x-8 sm:grid-cols-2">
              <li
                v-for="item in highlights"
                :key="item"
                class="flex items-center gap-3 border-b border-slate-950/10 py-2.5 text-sm font-medium text-slate-800"
              >
                <span class="h-px w-3 shrink-0 bg-amber-500" aria-hidden="true"></span>
                {{ item }}
              </li>
            </ul>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <a :href="`tel:${site.phone}`" class="btn btn-primary px-7 py-4">
                <AppIcon name="phone" size="h-4 w-4" />
                <span class="num text-[15px]">{{ site.phoneDisplay }}</span>
              </a>
              <NuxtLink to="/referanslar" class="btn btn-dark px-7 py-4">
                İşlerimizi Görün
                <AppIcon name="arrowRight" size="h-4 w-4" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- İSTATİSTİK ŞERİDİ -->
    <section class="relative bg-slate-950 py-12 text-white md:py-16">
      <div class="hazard h-1" aria-hidden="true"></div>
      <dl class="container-x grid grid-cols-2 gap-x-6 gap-y-8 pt-10 lg:grid-cols-4">
        <div v-for="stat in stats" :key="stat.label" class="flex flex-col">
          <dt class="order-2 mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-white/60 md:text-[11px]">
            {{ stat.label }}
          </dt>
          <dd class="order-1 font-display text-3xl font-black leading-none text-white md:text-4xl">
            {{ stat.value }}
          </dd>
        </div>
      </dl>
    </section>

    <!-- DEĞERLERİMİZ -->
    <section class="bg-white py-16 md:py-24">
      <div class="container-x">
        <div class="max-w-2xl">
          <span class="eyebrow">
            <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
            <span><span class="num text-[13px]">02</span> / Değerlerimiz</span>
          </span>
          <h2 class="display mt-3 text-[30px] text-slate-950 sm:text-4xl md:text-5xl">
            Hizmet anlayışımızın <span class="text-amber-700">temelleri</span>
          </h2>
          <p class="mt-4 leading-relaxed text-slate-600">
            Her operasyonda hız, güven ve şeffaflığı bir arada sunmayı hedefliyoruz.
          </p>
        </div>

        <div class="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(value, index) in values"
            :key="value.title"
            class="border-t-2 border-slate-950 pt-5"
          >
            <span class="num text-lg leading-none text-amber-700">
              0{{ index + 1 }}
            </span>
            <h3 class="mt-3 font-display text-xl font-black uppercase leading-none text-slate-950">
              {{ value.title }}
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-slate-600">{{ value.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <CtaBand text="Mezitli ve tüm Mersin genelinde 7/24 hizmet veriyoruz. Çekici talebiniz için bize ulaşabilirsiniz." />
  </div>
</template>

<script setup lang="ts">
import { site, stats, values } from '~/utils/site'

const highlights = [
  'Mezitli merkezli yerel hizmet',
  'Platformlu çekici ve profesyonel ekipman',
  'Yola çıkmadan net fiyat bilgisi',
  'Şehir içi ve şehirler arası hizmet'
]

useHead({
  title: 'Hakkımızda | Mezitli Çekici – Mezitli ve Mersin Oto Kurtarma',
  meta: [
    {
      name: 'description',
      content:
        "Mezitli Çekici hakkında: Mersin ve Mezitli'de 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti. Platformlu çekiciler, hasarsız taşıma ve şeffaf fiyat anlayışı."
    },
    {
      property: 'og:title',
      content: 'Hakkımızda | Mezitli Çekici – Mezitli ve Mersin Oto Kurtarma'
    },
    {
      property: 'og:description',
      content: 'Mezitli merkezli çekici ve yol yardım hizmeti: hızlı ulaşım, hasarsız taşıma ve şeffaf fiyat.'
    },
    { property: 'og:url', content: `${site.domain}/hakkimizda` },
    { name: 'twitter:title', content: 'Hakkımızda | Mezitli Çekici' }
  ],
  link: [{ rel: 'canonical', href: `${site.domain}/hakkimizda` }]
})
</script>
