<template>
  <div class="min-h-screen flex flex-col font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden bg-slate-50">
    <AppHeader />

    <main class="flex-grow pb-24 md:pb-0 relative">
      <NuxtPage />
    </main>

    <a 
      href="https://wa.me/905403003020?text=Merhaba, Mezitli Çekici hizmetiniz hakkında bilgi almak istiyorum." 
      target="_blank" 
      class="fixed bottom-28 right-6 md:bottom-10 md:right-10 z-[40] bg-[#25D366] text-white p-4 md:p-5 rounded-2xl shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
      aria-label="WhatsApp"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        class="w-7 h-7 md:w-8 md:h-8" 
        viewBox="0 0 448 512" 
        fill="currentColor"
      >
        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.2-3.2-5.6-.3-8.6 2.4-11.4 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.5 5.5-9.3 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
      </svg>
      <span class="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 font-bold whitespace-nowrap text-sm uppercase tracking-wider">
        Destek Hattı
      </span>
    </a>

    <div class="md:hidden fixed bottom-0 left-0 right-0 z-[40] p-4 bg-white/80 backdrop-blur-lg border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
      <a href="tel:+905403003020" class="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-blue-600/30 active:bg-blue-700 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        HEMEN YARDIM ÇAĞIR
      </a>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AutoTowing",
        "name": "Mezitli Çekici",
        "description": "Mezitli ve Mersin genelinde 7/24 profesyonel oto çekici ve yol yardım hizmeti.",
        "image": "https://mezitlicekici.com/image/ataturk.png", // Kendi domaininle değiştir
        "telephone": "+905403003020",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Mezitli",
          "addressRegion": "Mersin",
          "addressCountry": "TR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "36.7588",
          "longitude": "34.5085"
        },
        "url": "https://mezitlicekici.com",
        "openingHours": "Mo-Su 00:00-23:59" // 7/24 hizmet
      })
    }
  ]
})
</script>

<style>
/* Modern Scrollbar Tasarımı */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #f1f5f9;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Sayfa Geçiş Animasyonları (Daha Akıcı) */
.page-enter-active,
.page-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Genel Font ve Yumuşatma */
body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>