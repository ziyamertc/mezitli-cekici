<template>
  <header class="sticky top-0 z-50 bg-slate-950 text-white">
    <div class="hazard h-1" aria-hidden="true"></div>

    <nav class="container-x flex h-[70px] items-center justify-between gap-2 sm:gap-6 md:h-[80px]" aria-label="Ana menü">
      <BrandLogo />

      <ul class="hidden h-full items-stretch lg:flex">
        <li v-for="item in navItems" :key="item.path" class="flex">
          <NuxtLink
            :to="item.path"
            class="relative flex items-center border-b-2 px-4 font-mono text-[12px] font-medium uppercase tracking-[0.14em] transition-colors xl:px-5"
            :class="
              isActive(item.path)
                ? 'border-amber-500 text-white'
                : 'border-transparent text-white/60 hover:text-white'
            "
          >
            {{ item.name }}
          </NuxtLink>
        </li>
      </ul>

      <div class="header-actions flex shrink-0 items-center gap-2">
        <a
          :href="`tel:${site.phone}`"
          class="btn btn-primary hidden px-5 py-3.5 xl:inline-flex"
          :aria-label="`Hemen ara: ${site.phoneDisplay}`"
        >
          <AppIcon name="phone" size="h-4 w-4" />
          <span class="num text-[13px]">{{ site.phoneDisplay }}</span>
        </a>

        <a
          :href="`tel:${site.phone}`"
          class="btn btn-primary inline-flex h-11 w-11 p-0 xl:hidden"
          :aria-label="`Hemen ara: ${site.phoneDisplay}`"
        >
          <AppIcon name="phone" size="h-5 w-5" />
        </a>

        <button
          type="button"
          class="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-amber-500 hover:text-amber-400 lg:hidden"
          :aria-expanded="isMenuOpen"
          aria-controls="mobil-menu"
          aria-label="Menüyü aç"
          @click="openMenu"
        >
          <AppIcon name="menu" size="h-6 w-6" />
        </button>
      </div>
    </nav>

    <!-- Mobil menü -->
    <Transition name="menu">
      <div
        v-if="isMenuOpen"
        id="mobil-menu"
        class="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-slate-950 text-white lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Mobil menü"
      >
        <div class="hazard h-1 shrink-0" aria-hidden="true"></div>

        <div class="container-x flex h-[70px] shrink-0 items-center justify-between border-b border-white/10">
          <BrandLogo />
          <button
            type="button"
            class="flex h-11 w-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-amber-500 hover:text-amber-400"
            aria-label="Menüyü kapat"
            @click="closeMenu"
          >
            <AppIcon name="close" size="h-6 w-6" />
          </button>
        </div>

        <nav class="container-x flex flex-1 flex-col justify-center py-8" aria-label="Mobil menü">
          <NuxtLink
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="group flex items-center justify-between border-b border-white/10 py-5 transition-colors first:border-t"
            :class="isActive(item.path) ? 'text-amber-400' : 'text-white hover:text-amber-400'"
            @click="closeMenu"
          >
            <span class="font-display text-3xl font-black uppercase tracking-tight sm:text-4xl">
              {{ item.name }}
            </span>
            <AppIcon
              name="arrowRight"
              size="h-5 w-5 transition-transform group-hover:translate-x-1"
            />
          </NuxtLink>
        </nav>

        <div class="container-x shrink-0 space-y-3 border-t border-white/10 py-6">
          <a :href="`tel:${site.phone}`" class="btn btn-primary w-full px-6 py-4 text-base">
            <AppIcon name="phone" size="h-5 w-5" />
            <span class="num">{{ site.phoneDisplay }}</span>
          </a>
          <a
            :href="whatsappUrl('Merhaba, yolda kaldım. Konumum: ')"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-light-outline w-full px-6 py-4"
          >
            <AppIcon name="whatsapp" size="h-5 w-5 text-[#25D366]" />
            WhatsApp'tan Yaz
          </a>
          <p class="pt-1 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
            7/24 Kesintisiz Hizmet / Mezitli, Mersin
          </p>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { site, navItems, whatsappUrl } from '~/utils/site'

const route = useRoute()
const isMenuOpen = ref(false)

const isActive = (path: string) =>
  path === '/' ? route.path === '/' : route.path.startsWith(path)

const openMenu = () => {
  isMenuOpen.value = true
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') closeMenu()
}

watch(isMenuOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
  if (open) {
    window.addEventListener('keydown', onKeydown)
  } else {
    window.removeEventListener('keydown', onKeydown)
  }
})

watch(
  () => route.fullPath,
  () => closeMenu()
)

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
  }
})
</script>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.18s linear;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}

@media (max-width: 359px) {
  .header-actions > a,
  .header-actions > button {
    width: 40px;
    height: 40px;
  }
}
</style>
