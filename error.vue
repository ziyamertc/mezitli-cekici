<template>
  <div class="flex min-h-screen flex-col bg-slate-950 text-white">
    <div class="hazard h-1" aria-hidden="true"></div>
    <div class="container-x flex flex-1 flex-col py-10">
      <BrandLogo />

      <div class="flex flex-1 flex-col justify-center py-14">
        <p class="font-mono text-xs font-medium uppercase tracking-[0.22em] text-amber-400">
          Hata / {{ error.statusCode || 404 }}
        </p>
        <p class="mt-4 font-display text-[110px] font-black leading-[0.85] tracking-[-0.04em] text-white md:text-[180px]">
          {{ error.statusCode || 404 }}
        </p>
        <h1 class="display mt-6 text-4xl text-white md:text-5xl">Sayfa bulunamadı</h1>
        <p class="mt-4 max-w-md leading-relaxed text-white/70">
          Aradığınız sayfa taşınmış veya kaldırılmış olabilir. Ana sayfaya dönebilir ya da bize doğrudan
          ulaşabilirsiniz.
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" class="btn btn-primary px-7 py-4" @click="goHome">
            <AppIcon name="arrowRight" size="h-4 w-4 rotate-180" />
            Ana Sayfaya Dön
          </button>
          <a href="tel:+905403003020" class="btn btn-light-outline px-7 py-4">
            <AppIcon name="phone" size="h-4 w-4" />
            0540 300 30 20
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

const goHome = () => clearError({ redirect: '/' })

useHead({
  title: 'Sayfa Bulunamadı | Mezitli Çekici',
  meta: [{ name: 'robots', content: 'noindex, follow' }]
})
</script>
