<template>
  <div>
    <PageHero
      eyebrow="Referanslar"
      current="Referanslar"
      path="/referanslar"
      description="Mezitli Çekici olarak gerçekleştirdiğimiz çekici, kurtarma ve taşıma hizmetlerinden fotoğraflar."
    >
      Sahadan <span class="text-amber-400">çalışmalarımız</span>
    </PageHero>

    <section class="py-16 md:py-24">
      <div class="container-x">
        <!-- Kategori filtreleri -->
        <div
          class="flex flex-wrap items-center gap-x-6 border-b border-slate-950/15"
          role="tablist"
          aria-label="Kategori filtresi"
        >
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            role="tab"
            :aria-selected="activeCategory === category"
            class="-mb-px border-b-2 px-0.5 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.14em] transition-colors"
            :class="
              activeCategory === category
                ? 'border-amber-500 text-slate-950'
                : 'border-transparent text-slate-500 hover:text-slate-950'
            "
            @click="activeCategory = category"
          >
            {{ category }}
          </button>
        </div>

        <!-- Galeri -->
        <div class="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <button
            v-for="work in filteredWorks"
            :key="work.image"
            type="button"
            class="group block text-left"
            @click="openWork(work)"
          >
            <div class="relative aspect-[4/3] cursor-zoom-in overflow-hidden bg-slate-100">
              <img
                :src="work.image"
                :alt="work.title"
                width="508"
                height="381"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span
                class="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center bg-slate-950 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              >
                <AppIcon name="zoom" size="h-4 w-4" />
              </span>
            </div>

            <div class="flex items-center gap-2 border-b border-slate-950/15 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
              <span class="text-amber-700">{{ work.category }}</span>
              <span class="text-amber-600" aria-hidden="true">/</span>
              <span>{{ work.location }}</span>
            </div>
            <h2 class="mt-3 font-display text-2xl font-black uppercase leading-[0.95] text-slate-950 transition-colors group-hover:text-amber-700">
              {{ work.title }}
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ work.description }}</p>
          </button>
        </div>
      </div>
    </section>

    <CtaBand text="Aracınız için çekici veya yol yardım talebinizde 7/24 bize ulaşabilirsiniz." />

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="selected"
          class="fixed inset-0 z-[150] flex items-center justify-center bg-slate-950/95 p-4"
          role="dialog"
          aria-modal="true"
          :aria-label="selected.title"
          @click.self="closeWork"
        >
          <div class="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-slate-950 text-white">
            <button
              type="button"
              class="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-white/25 bg-slate-950 text-white transition-colors hover:border-amber-500 hover:text-amber-400"
              aria-label="Görseli kapat"
              @click="closeWork"
            >
              <AppIcon name="close" size="h-5 w-5" />
            </button>

            <div class="flex items-center justify-center bg-black">
              <img
                :src="selected.image"
                :alt="selected.title"
                class="max-h-[58vh] w-full object-contain"
              />
            </div>

            <div class="p-6 md:p-8">
              <div class="flex flex-wrap items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em]">
                <span class="text-amber-400">{{ selected.category }}</span>
                <span class="text-amber-500" aria-hidden="true">/</span>
                <span class="text-white/60">{{ selected.location }}</span>
              </div>
              <h2 class="display mt-3 text-3xl text-white md:text-4xl">
                {{ selected.title }}
              </h2>
              <p class="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
                {{ selected.description }}
              </p>
              <div class="mt-6 flex flex-col gap-3 sm:flex-row">
                <a :href="`tel:${site.phone}`" class="btn btn-primary px-6 py-3.5">
                  <AppIcon name="phone" size="h-4 w-4" />
                  <span class="num text-[14px]">{{ site.phoneDisplay }}</span>
                </a>
                <a
                  :href="whatsappUrl('Merhaba, benzer bir taşıma için bilgi almak istiyorum.')"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-light-outline px-6 py-3.5"
                >
                  <AppIcon name="whatsapp" size="h-4 w-4 text-[#25D366]" />
                  WhatsApp'tan Yaz
                </a>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { site, whatsappUrl, works } from '~/utils/site'
import type { Work } from '~/utils/site'

const categories = ['Tümü', ...Array.from(new Set(works.map((work) => work.category)))]
const activeCategory = ref('Tümü')
const selected = ref<Work | null>(null)

const filteredWorks = computed(() =>
  activeCategory.value === 'Tümü'
    ? works
    : works.filter((work) => work.category === activeCategory.value)
)

const openWork = (work: Work) => {
  selected.value = work
}

const closeWork = () => {
  selected.value = null
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') closeWork()
}

watch(selected, (work) => {
  if (import.meta.client) {
    document.body.style.overflow = work ? 'hidden' : ''
  }
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (import.meta.client) document.body.style.overflow = ''
})

useHead({
  title: 'Referanslar | Mezitli Çekici – Çekici ve Kurtarma Operasyonlarımız',
  meta: [
    {
      name: 'description',
      content:
        "Mezitli Çekici ile tamamlanan oto çekici, yol yardım, kaza kurtarma ve hassas araç taşıma hizmetlerinden fotoğraflar. Mersin ve Mezitli'de tamamlanan çalışmalarımız."
    },
    {
      property: 'og:title',
      content: 'Referanslar | Mezitli Çekici – Çekici ve Kurtarma Operasyonlarımız'
    },
    {
      property: 'og:description',
      content: 'Mezitli Çekici ile tamamlanan çekici, kurtarma ve taşıma çalışmaları.'
    },
    { property: 'og:url', content: `${site.domain}/referanslar` },
    { name: 'twitter:title', content: 'Referanslar | Mezitli Çekici' }
  ],
  link: [{ rel: 'canonical', href: `${site.domain}/referanslar` }]
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s linear;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
