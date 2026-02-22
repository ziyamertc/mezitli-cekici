<template>
  <header class="sticky top-0 z-[100] bg-white/95 backdrop-blur-md border-b border-slate-100">
    <nav class="relative z-[110] max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
       <button 
          @click.stop="toggleMenu" 
          type="button"
          class="md:hidden p-3 -mr-2 text-slate-900 bg-slate-100 rounded-xl active:bg-slate-200 transition-colors pointer-events-auto relative z-[130]"
        >
          <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
    </nav>

    <Transition name="mobile-menu">
      <div v-if="isMenuOpen" class="fixed inset-0 z-[120] md:hidden bg-white flex flex-col">
        <div class="flex flex-col h-full pt-28 pb-10 px-6 overflow-y-auto">
          <div class="flex flex-col gap-6">
            <NuxtLink 
              v-for="item in menuItems" 
              :key="item.path" 
              :to="item.path"
              @click="closeMenu"
              class="text-3xl font-black text-slate-900 border-b border-slate-50 pb-4 flex justify-between items-center"
            >
              {{ item.name }}
              <span class="text-blue-600 text-xl">→</span>
            </NuxtLink>
          </div>
          
          <div class="mt-auto">
            <a href="tel:+905403003020" class="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-2xl">
              📞 HEMEN YARDIM ÇAĞIR
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
/* Transition animasyonlarını manuel CSS ile daha garanti hale getirdik */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease-in-out;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.router-link-active {
  color: #2563eb;
}
</style>

<script setup>
const isMenuOpen = ref(false)

const menuItems = [
  { name: 'Ana Sayfa', path: '/' },
  { name: 'Hakkımızda', path: '/hakkimizda' },
  { name: 'Hizmetlerimiz', path: '/hizmetler' },
  { name: 'Referanslar', path: '/referanslar' }
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  updateScrollLock()
}

const closeMenu = () => {
  isMenuOpen.value = false
  updateScrollLock()
}

const updateScrollLock = () => {
  if (isMenuOpen.value) {
    document.body.style.overflow = 'hidden'
    document.body.style.touchAction = 'none' // Mobil kaydırmayı tamamen keser
  } else {
    document.body.style.overflow = ''
    document.body.style.touchAction = ''
  }
}

// Rota değişiminde her şeyi sıfırla
watch(() => useRoute().path, () => {
  closeMenu()
})
</script>