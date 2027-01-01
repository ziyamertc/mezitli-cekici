<template>
  <footer class="relative bg-slate-950 text-white">
    <div class="hazard h-1" aria-hidden="true"></div>

    <div class="container-x pt-16 pb-28 lg:pt-20 lg:pb-16">
      <div class="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <!-- Marka -->
        <div class="lg:col-span-4">
          <BrandLogo size="lg" />
          <p class="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            Mezitli merkezli hizmetimizle Mersin ve tüm ilçelerinde 7/24 oto çekici, yol yardım ve araç kurtarma
            desteği sunuyoruz.
          </p>
          <div class="mt-7 flex gap-2.5">
            <a
              :href="site.instagram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram sayfamız"
              class="flex h-10 w-10 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-amber-500 hover:text-amber-400"
            >
              <AppIcon name="instagram" size="h-[17px] w-[17px]" />
            </a>
            <a
              :href="site.facebook"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook sayfamız"
              class="flex h-10 w-10 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-amber-500 hover:text-amber-400"
            >
              <AppIcon name="facebook" size="h-[17px] w-[17px]" />
            </a>
            <a
              :href="whatsappUrl('Merhaba, Mezitli Çekici hizmeti hakkında bilgi almak istiyorum.')"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp ile yazın"
              class="flex h-10 w-10 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-amber-500 hover:text-amber-400"
            >
              <AppIcon name="whatsapp" size="h-[17px] w-[17px]" />
            </a>
          </div>
        </div>

        <!-- Hizmetler -->
        <div class="lg:col-span-3">
          <h2 class="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-500">
            Hizmetlerimiz
          </h2>
          <ul class="mt-5 space-y-3 text-sm text-white/65">
            <li v-for="service in services" :key="service.slug">
              <NuxtLink
                :to="`/hizmetler#${service.slug}`"
                class="transition-colors hover:text-amber-400"
              >
                {{ service.title }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Kurumsal -->
        <div class="lg:col-span-2">
          <h2 class="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-500">
            Kurumsal
          </h2>
          <ul class="mt-5 space-y-3 text-sm text-white/65">
            <li v-for="item in navItems" :key="item.path">
              <NuxtLink :to="item.path" class="transition-colors hover:text-amber-400">
                {{ item.name }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/gizlilik-politikasi" class="transition-colors hover:text-amber-400">
                Gizlilik Politikası
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- İletişim -->
        <div class="lg:col-span-3">
          <h2 class="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-500">
            Bize Ulaşın
          </h2>
          <a
            :href="`tel:${site.phone}`"
            class="mt-5 block border-y border-white/10 py-5 transition-colors hover:text-amber-400"
          >
            <span class="block font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
              7/24 Acil Hat
            </span>
            <span class="num mt-2 block text-[32px] leading-none">
              {{ site.phoneDisplay }}
            </span>
          </a>

          <dl class="mt-5 space-y-4 text-sm text-white/65">
            <div>
              <dt class="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">Konum</dt>
              <dd class="mt-1">Mezitli, Mersin — tüm ilçeler ve şehirler arası</dd>
            </div>
            <div>
              <dt class="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">Çalışma Saatleri</dt>
              <dd class="mt-1">Haftanın 7 günü, 24 saat</dd>
            </div>
          </dl>
        </div>
      </div>

      <div
        class="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 font-mono text-[11px] uppercase tracking-[0.14em] text-white/50 md:flex-row"
      >
        <p>© {{ year }} Mezitli Çekici — Tüm hakları saklıdır.</p>
        <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <NuxtLink to="/gizlilik-politikasi" class="transition-colors hover:text-white">
            KVKK ve Gizlilik Politikası
          </NuxtLink>
          <span>Mezitli / Mersin</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { site, navItems, services, whatsappUrl } from '~/utils/site'

const year = new Date().getFullYear()
</script>
