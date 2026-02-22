<template>
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
    <div class="absolute inset-0 pointer-events-none flex justify-between items-center px-2 md:px-4 overflow-hidden">
      <div class="opacity-10 md:opacity-20 transition-opacity">
        <img src="/image/turk-bayragi.png" alt="Türk Bayrağı" class="h-10 md:h-14 w-auto object-contain" />
      </div>
      <div class="opacity-10 md:opacity-20 transition-opacity">
        <img src="/image/ataturk.png" alt="Mustafa Kemal Atatürk" class="h-10 md:h-14 w-auto object-contain" />
      </div>
    </div>

    <nav class="relative z-[60] max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
      <NuxtLink to="/" class="flex items-center gap-2 group">
        <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
          M
        </div>
        <div class="flex flex-col">
          <span class="text-lg font-extrabold tracking-tight text-slate-900 leading-none uppercase">Mezitli Çekici</span>
          <span class="text-[10px] font-bold text-blue-600 tracking-[0.2em] leading-none mt-1 uppercase">Çekici & Kurtarma</span>
        </div>
      </NuxtLink>

      <div class="hidden md:flex items-center gap-8">
        <NuxtLink 
          v-for="item in menuItems" 
          :key="item.path" 
          :to="item.path"
          class="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors tracking-wide"
          active-class="text-blue-600"
        >
          {{ item.name }}
        </NuxtLink>
      </div>

      <div class="flex items-center gap-3">
        <a 
          href="tel:+905403003020" 
          class="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2.5 rounded-xl text-sm font-extrabold hover:bg-blue-100 transition-colors shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 004.587 4.587l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          <span class="hidden sm:inline">0540 300 30 20</span>
          <span class="sm:hidden uppercase tracking-tighter">Ara</span>
        </a>

        <button 
          @click="toggleMenu" 
          class="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors relative z-[70]"
          aria-label="Menü"
        >
          <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </nav>

    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-x-full"
      enter-to-class="opacity-100 translate-x-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-x-0"
      leave-to-class="opacity-0 translate-x-full"
    >
      <div v-if="isMenuOpen" class="fixed inset-0 z-[55] md:hidden bg-white overflow-y-auto">
        <div class="flex flex-col min-h-full pt-[88px] pb-10 px-6">
          <div class="flex flex-col gap-6">
            <NuxtLink 
              v-for="item in menuItems" 
              :key="item.path" 
              :to="item.path"
              @click="toggleMenu"
              class="text-3xl font-black text-slate-900 border-b border-slate-50 pb-4 active:text-blue-600"
            >
              {{ item.name }}
            </NuxtLink>
          </div>
          
          <div class="mt-auto pt-10">
            <a href="tel:+905403003020" class="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-blue-600/30 flex items-center justify-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              HEMEN YARDIM ÇAĞIR
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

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
  if (isMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

watch(() => useRoute().path, () => {
  isMenuOpen.value = false
  document.body.style.overflow = ''
})
</script>