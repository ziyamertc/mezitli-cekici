<template>
  <div>
    <section class="relative bg-slate-900 py-16 md:py-24 px-6 overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 left-0 w-72 h-72 md:w-96 md:h-96 bg-blue-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div class="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-10 items-center">
        <div class="text-center md:text-left">
          <h1 class="text-3xl md:text-6xl font-extrabold text-white leading-tight mb-6">
            Mezitli'de <span class="text-blue-500">7/24</span> Güvenilir Çekici Hizmeti
          </h1>
          <p class="text-base md:text-lg text-slate-300 mb-8 md:mb-10 leading-relaxed">
            Yolda mı kaldınız? Mersin Mezitli ve çevresinde en hızlı, en uygun fiyatlı oto kurtarma ve yol yardım hizmeti için bir tık uzağınızdayız.
          </p>
          <div class="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <a href="tel:+905403003020" class="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-500 active:scale-95 transition-all shadow-lg shadow-blue-900/20 text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Hemen Ara
            </a>
          </div>
        </div>

        <div class="block md:block mt-8 md:mt-0">
          <div class="bg-slate-800 rounded-2xl md:rounded-3xl p-4 md:p-8 border border-slate-700 shadow-2xl">
             <div class="aspect-video bg-slate-700 rounded-lg md:rounded-xl flex items-center justify-center text-slate-500 italic text-sm md:text-base">
               <img 
                 src="/image/resim1.png" 
                 alt="Mezitli Çekici Hizmet Aracı" 
                 class="w-full h-full object-cover"
                 loading="lazy"
               >
             </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 md:py-20 px-6 max-w-7xl mx-auto">
      <div class="text-center mb-12 md:mb-16">
        <h2 class="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Neden Bizi Seçmelisiniz?</h2>
        <div class="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <div v-for="feature in features" :key="feature.title" class="p-6 md:p-8 bg-white rounded-2xl border border-slate-100 hover:shadow-xl transition-shadow text-center">
          <div class="text-4xl mb-4">{{ feature.icon }}</div>
          <h3 class="text-lg md:text-xl font-bold mb-3 text-slate-900">{{ feature.title }}</h3>
          <p class="text-sm md:text-base text-slate-500 leading-relaxed">{{ feature.desc }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>

useHead({
  title: 'Mezitli Çekici | 7/24 Oto Kurtarma, Yol Yardım – Mezitli, Toroslar, Akdeniz, Yenişehir, Tarsus',
  meta: [
    {
      name: 'description',
      content: 'Mersin genelinde 7/24 acil çekici ve oto kurtarma hizmeti. Mezitli, Toroslar, Yenişehir, Akdeniz, Tarsus, Erdemli, Silifke, Anamur, Mut ve tüm ilçelerde hızlı yol yardım, araç çekme ve en yakın çekici hizmeti.'
    },
    {
      name: 'keywords',
      content: 'Mersin çekici, En uygun çekici, uygun fiyatlı çekici, Mersin oto kurtarma, Mersin yol yardım, Mezitli çekici, Toroslar çekici, Kuyuluk çekici, Kuyuluk oto çekici,Kuyuluk oto kurtarma,Davultepe çekici,Davultepe oto çekici,Davultepe oto kurtarma, Özbay Kurtarma, Ramazan Özbay,Ramazan Özbay Kurtarma, En yakın çekici, En yakın oto çekici, 2.çevre yolu çekici,Huzurkent çekici,Yenişehir çekici, Akdeniz çekici, Tarsus çekici, Erdemli çekici, Silifke çekici, Anamur çekici, Mut çekici, 7/24 çekici Mersin, acil çekici, en yakın çekici, araç çekme hizmeti, oto kurtarma Mersin, yol yardım Mersin'
    },

    // Open Graph
    { property: 'og:title', content: 'Mersin 7/24 Çekici ve Oto Kurtarma Hizmeti' },
    { property: 'og:description', content: 'Mezitli, Toroslar, Yenişehir ve tüm Mersin ilçelerinde hızlı ve güvenilir çekici hizmeti.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://mezitlicekici.com' },

    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Mezitli Çekici – 7/24 Oto Kurtarma' },
    { name: 'twitter:description', content: 'Mersin ve tüm ilçelerinde en yakın çekici ve acil yol yardım hizmeti.' }
  ],
  link: [
    { rel: 'canonical', href: 'https://mezitlicekici.com' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Mezitli Çekici",
        "image": "https://mezitlicekici.com/logo.png",
        "@id": "https://mezitlicekici.com",
        "url": "https://mezitlicekici.com",
        "telephone": "+905403003020",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Mersin",
          "addressCountry": "TR"
        },
        "areaServed": [
          "Mezitli",
          "Toroslar",
          "Yenişehir",
          "Akdeniz",
          "Tarsus",
          "Erdemli",
          "Silifke",
          "Anamur",
          "Mut",
          "Bozyazı",
          "Aydıncık",
          "Gülnar",
          "Çamlıyayla"
        ],
        "openingHours": "Mo-Su 00:00-23:59"
      })
    }
  ]
})

const features = [
  { icon: '🚀', title: 'Hızlı Ulaşım', desc: 'Mezitli’nin her noktasına ortalama 15-20 dakikada ulaşıyoruz.' },
  { icon: '💰', title: 'Uygun Fiyat', desc: 'Kaliteli hizmeti en ekonomik fiyat garantisiyle sunuyoruz.' },
  { icon: '🛠️', title: '7/24 Destek', desc: 'Günün her saati, hava koşulu ne olursa olsun yanınızdayız.' }
]
</script>