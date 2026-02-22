<template>
  <header class="sticky top-0 z-[999] bg-white border-b border-slate-100">
    
    <div class="absolute inset-0 pointer-events-none hidden md:flex justify-between items-center px-8 overflow-hidden select-none">
  <img src="/image/turk-bayragi.png" alt="TR" class="h-14 w-auto object-contain opacity-100" />
  <img src="/image/ataturk.png" alt="ATATURK" class="h-14 w-auto object-contain opacity-100" />
</div>

    <nav class="relative z-[1000] max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
      
      <NuxtLink to="/" class="flex items-center gap-3 group pointer-events-auto">
        <div class="w-12 h-10  rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg">
          <img src="/image/logo.png" alt="Mezitli Çekici">
        </div>
        <div class="flex flex-col">
          <h1 class="text-lg font-black tracking-tighter text-slate-900 leading-none uppercase">Mezitli Çekici</h1>
          <span class="text-[10px] font-bold text-blue-600 tracking-widest leading-none mt-1 uppercase">Oto Kurtarma</span>
        </div>
      </NuxtLink>

      <div class="hidden lg:flex items-center gap-8">
        <NuxtLink 
          v-for="item in menuItems" 
          :key="item.path" 
          :to="item.path"
          class="text-sm font-black text-slate-600 hover:text-blue-600 transition-colors uppercase"
          active-class="text-blue-600"
        >
          {{ item.name }}
        </NuxtLink>
      </div>

      <div class="flex items-center gap-3 relative z-[1001]">
        <a 
          href="tel:+905403003020" 
          class="bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-black flex items-center gap-2 shadow-md active:scale-95 transition-transform"
        >
          <span class="hidden md:inline">0540 300 30 20</span>
          <span class="md:hidden uppercase text-[11px]">Ara</span>
        </a>

        <button 
          @click.stop="toggleMenu" 
          type="button"
          class="lg:hidden p-3 bg-slate-100 text-slate-900 rounded-xl active:bg-slate-200 pointer-events-auto"
        >
          <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </nav>

    <Transition name="slide">
      <div v-if="isMenuOpen" class="fixed inset-0 z-[1100] bg-white flex flex-col lg:hidden">
        <div class="flex items-center justify-between px-6 py-5 border-b border-slate-100">
           <span class="font-black text-blue-600 uppercase tracking-widest">MENÜ</span>
           <button @click="toggleMenu" class="p-2 bg-slate-100 rounded-full text-slate-900">
             <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
               <path d="M6 18L18 6M6 6l12 12" />
             </svg>
           </button>
        </div>

        <div class="flex flex-col p-8 gap-8">
          <NuxtLink 
            v-for="item in menuItems" 
            :key="item.path" 
            :to="item.path"
            @click="toggleMenu"
            class="text-4xl font-black text-slate-900 hover:text-blue-600 transition-colors"
          >
            {{ item.name }}
          </NuxtLink>
        </div>

        <div class="mt-auto p-6">
           <a href="tel:+905403003020" class="w-full bg-blue-600 text-white py-6 rounded-2xl font-black text-xl flex items-center justify-center gap-4 shadow-2xl">
             📞 HEMEN YARDIM AL
           </a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup>
const isMenuOpen = ref(false)

const menuItems = [
  { name: 'Anasayfa', path: '/' },
  { name: 'Hakkımızda', path: '/hakkimizda' },
  { name: 'Hizmetler', path: '/hizmetler' },
  { name: 'Referanslar', path: '/referanslar' }
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}

watch(() => useRoute().path, () => {
  isMenuOpen.value = false
  document.body.style.overflow = ''
})
</script>

<style scoped>
.slide-enter-active, .slide-leave-active {
  transition: all 0.4s ease-in-out;
}
.slide-enter-from, .slide-leave-to {
  transform: translateX(100%);
}
.router-link-active {
  color: #2563eb !important;
}
</style>