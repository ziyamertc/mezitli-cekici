<template>
  <div>
    <PageHero
      eyebrow="Yasal"
      current="Gizlilik Politikası"
      path="/gizlilik-politikasi"
      description="Mezitli Çekici olarak kişisel verilerinizin güvenliğine ve gizliliğine büyük önem veriyoruz."
    >
      Gizlilik Politikası <span class="text-amber-400">ve KVKK</span>
    </PageHero>

    <section class="py-16 md:py-24">
      <div class="container-x">
        <div class="mx-auto max-w-3xl">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-950/15 pb-5">
            <p class="font-display text-base font-black uppercase tracking-wide text-slate-950">
              6698 Sayılı Kişisel Verilerin Korunması Kanunu Aydınlatma Metni
            </p>
            <span class="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
              Son güncelleme: Ocak 2027
            </span>
          </div>

          <div class="mt-8 space-y-9">
            <p class="leading-relaxed text-slate-600">
              Mezitli Çekici olarak, kullanıcılarımızın kişisel verilerinin korunmasına büyük önem veriyoruz.
              6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca verileriniz aşağıdaki şekilde
              işlenmektedir.
            </p>

            <div
              v-for="(section, index) in sections"
              :key="section.title"
              class="border-t border-slate-950/10 pt-6"
            >
              <h2 class="display flex items-baseline gap-3 text-2xl text-slate-950 md:text-[28px]">
                <span class="num text-lg text-amber-700">
                  0{{ index + 1 }}
                </span>
                <span>{{ section.title }}</span>
              </h2>
              <p class="mt-3 leading-relaxed text-slate-600">{{ section.text }}</p>
            </div>

            <div class="border-t-2 border-slate-950 pt-6">
              <h2 class="display text-2xl text-slate-950 md:text-[28px]">İletişim</h2>
              <p class="mt-3 text-sm leading-relaxed text-slate-600">
                Gizlilik politikamız veya kişisel verilerinizle ilgili her türlü talep ve sorunuz için bize
                aşağıdaki numaradan 7/24 ulaşabilirsiniz.
              </p>
              <div class="mt-5 flex flex-col gap-3 sm:flex-row">
                <a :href="`tel:${site.phone}`" class="btn btn-primary px-6 py-3.5">
                  <AppIcon name="phone" size="h-4 w-4" />
                  <span class="num text-[14px]">{{ site.phoneDisplay }}</span>
                </a>
                <a
                  :href="whatsappUrl('Merhaba, KVKK kapsamında bir talebim var.')"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-outline px-6 py-3.5"
                >
                  <AppIcon name="whatsapp" size="h-4 w-4 text-[#0E7A3C]" />
                  WhatsApp'tan Yaz
                </a>
              </div>
            </div>
          </div>

          <div class="mt-10 border-t border-slate-950/15 pt-6">
            <NuxtLink
              to="/"
              class="inline-flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-slate-950 transition-colors hover:text-amber-700"
            >
              <AppIcon name="arrowRight" size="h-4 w-4 rotate-180" />
              Ana Sayfaya Dön
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { site, whatsappUrl } from '~/utils/site'

const sections = [
  {
    title: 'Veri Sorumlusu',
    text: "Mezitli Çekici, web sitesi ve iletişim kanalları üzerinden paylaştığınız telefon numarası ve konum bilgilerini yalnızca hizmet sunumu amacıyla kullanır."
  },
  {
    title: 'Veri İşleme Amacı',
    text: 'Paylaşılan verileriniz; yol yardım ve çekici hizmetinin sağlanması, konumunuza en hızlı şekilde ulaşılması, hizmetin planlanması ve sizinle iletişim kurulması amaçlarıyla işlenir.'
  },
  {
    title: 'Verilerin Paylaşımı',
    text: 'Kişisel verileriniz, yasal zorunluluklar haricinde üçüncü şahıslarla asla paylaşılmaz ve ticari amaçla kullanılmaz.'
  },
  {
    title: 'Çerezler ve Site Verileri',
    text: 'Web sitemiz kişisel kimliğinizi belirlemeye yönelik çerez toplamaz. Yalnızca sitenin temel çalışması için gerekli teknik veriler kullanılabilir.'
  },
  {
    title: 'Veri Güvenliği ve Saklama',
    text: 'Verileriniz yalnızca hizmetin gerektirdiği süre boyunca saklanır ve yetkisiz erişime karşı korunur. Sürenin sonunda mevzuata uygun şekilde silinir veya anonim hale getirilir.'
  },
  {
    title: 'Haklarınız',
    text: 'KVKK uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya silinmesini isteme ve işlemenin sınırlandırılmasını talep etme hakkına sahipsiniz.'
  }
]

useHead({
  title: 'Gizlilik Politikası ve KVKK | Mezitli Çekici',
  meta: [
    {
      name: 'description',
      content:
        "Mezitli Çekici gizlilik politikası ve KVKK aydınlatma metni. Kişisel verilerinizin işlenmesi, korunması ve haklarınız hakkında bilgi edinin."
    },
    { property: 'og:title', content: 'Gizlilik Politikası ve KVKK | Mezitli Çekici' },
    { property: 'og:url', content: `${site.domain}/gizlilik-politikasi` }
  ],
  link: [{ rel: 'canonical', href: `${site.domain}/gizlilik-politikasi` }]
})
</script>
