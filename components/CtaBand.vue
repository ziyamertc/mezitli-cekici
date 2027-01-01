<template>
  <section class="bg-slate-950 text-white">
    <div class="hazard h-1" aria-hidden="true"></div>
    <div class="container-x py-14 md:py-20">
      <div class="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <span class="eyebrow text-amber-400">
            <span class="h-px w-8 bg-amber-500" aria-hidden="true"></span>
            7/24 Destek Hattı
          </span>
          <h2 class="display mt-4 text-[26px] text-white min-[360px]:text-[32px] sm:text-4xl md:text-5xl">
            Çekici ve yol yardım için<br class="hidden sm:block" />{{ ' ' }}
            <span class="text-amber-400">7/24 ulaşabilirsiniz.</span>
          </h2>
          <p class="mt-5 max-w-xl text-base leading-relaxed text-white/70">
            {{ text }}
          </p>
        </div>

        <div class="flex flex-col gap-3">
          <a :href="`tel:${site.phone}`" class="btn btn-primary px-7 py-4 text-sm">
            <AppIcon name="phone" size="h-5 w-5" />
            <span class="num text-[15px]">{{ site.phoneDisplay }}</span>
          </a>
          <a
            :href="whatsappUrl('Merhaba, çekici hizmeti almak istiyorum.')"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-light-outline px-7 py-4 text-sm"
          >
            <AppIcon name="whatsapp" size="h-5 w-5 text-[#25D366]" />
            WhatsApp'tan Yaz
          </a>
          <p class="pt-1 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
            7/24 Kesintisiz Hizmet / Mezitli &amp; Tüm Mersin
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { site, whatsappUrl } from '~/utils/site'

withDefaults(
  defineProps<{
    text?: string
  }>(),
  {
    text: "Mezitli ve çevresinde ortalama 15-20 dakikalık varış süresiyle hizmet veriyoruz. Çekici, yol yardım veya kurtarma talebiniz için telefon ya da WhatsApp üzerinden bize ulaşabilirsiniz."
  }
)
</script>
