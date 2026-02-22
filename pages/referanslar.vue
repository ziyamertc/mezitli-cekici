<template>
  <div class="bg-slate-50 min-h-screen pb-20">
    <section class="bg-slate-900 py-20 px-6">
      <div class="max-w-7xl mx-auto text-center">
        <h1 class="text-4xl md:text-5xl font-black text-white mb-6">Operasyonel Kayıtlar</h1>
        <p class="text-slate-400 max-w-2xl mx-auto text-lg font-medium">
          Mezitli Çekici tarafından başarıyla tamamlanan bazı kurtarma ve taşıma operasyonlarına dair görseller.
        </p>
      </div>
    </section>

    <section class="py-16 px-6">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="(work, index) in works" :key="index" 
             class="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100 group hover:shadow-2xl transition-all duration-500">
          
          <div class="aspect-[4/3] bg-slate-200 overflow-hidden relative">
            <div class="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
            <img 
              :src="work.image" 
              :alt="work.title"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            >
            <div class="absolute bottom-4 left-4 z-20">
              <span class="bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                {{ work.category }}
              </span>
            </div>
          </div>

          <div class="p-6">
            <div class="flex items-center gap-2 text-slate-400 text-xs font-bold mb-3 uppercase tracking-tighter">
              <span>📍 {{ work.location }}</span>
              <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span>{{ work.date }}</span>
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2 leading-tight">
              {{ work.title }}
            </h3>
            <p class="text-sm text-slate-500 leading-relaxed italic">
              {{ work.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="px-6">
      <div class="max-w-4xl mx-auto bg-slate-900 rounded-[2.5rem] p-12 text-center border border-slate-800 shadow-2xl relative overflow-hidden">
        <div class="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>
        <h2 class="text-2xl md:text-3xl font-bold text-white mb-6">Aracınız Güvenli Ellerde</h2>
        <p class="text-slate-400 mb-8 font-medium italic">Profesyonel ekipman ve hasarsız taşıma prensibiyle her türlü zorlu operasyon başarıyla yönetilmektedir.</p>
        <a href="tel:+905403003020" class="inline-flex items-center gap-3 bg-blue-600 text-white px-10 py-4 rounded-xl font-black hover:bg-blue-500 transition-all active:scale-95 shadow-xl shadow-blue-600/20">
           📞 ŞİMDİ YARDIM ÇAĞIR
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
const works = [
  {
    title: 'Şehirler Arası Araç Transferi',
    category: 'Oto Çekici',
    location: 'Mezitli - Pozcu',
    date: 'Ocak 2026',
    description: 'Arızalanan binek aracın, yetkili servise hasarsız bir şekilde nakli gerçekleştirilmiştir.',
    image: '/image/resim3.png'
  },
  {
    title: 'Gece Yarısı Yol Yardım Operasyonu',
    category: 'Yol Yardım',
    location: 'Mezitli Sahil',
    date: 'Şubat 2026',
    description: 'Lastik arızası sebebiyle mahsur kalan araca yerinde müdahale edilerek güvenli bölgeye sevki sağlanmıştır.',
    image: '/image/resim4.png'
  },
  {
    title: 'Lüks Araç Sevkiyatı',
    category: 'Hassas Taşıma',
    location: 'Viranşehir',
    date: 'Şubat 2026',
    description: 'Sıfır km aracın, bayiden adrese özel ekipmanlar kullanılarak transferi tamamlanmıştır.',
    image: '/image/resim5.png'
  },
  {
    title: 'Şehirler Arası Araç Transferi',
    category: 'Oto Çekici',
    location: 'Mezitli - Pozcu',
    date: 'Ocak 2026',
    description: 'Arızalanan binek aracın, yetkili servise hasarsız bir şekilde nakli gerçekleştirilmiştir.',
    image: '/image/resim6.png'
  },
  {
    title: 'Gece Yarısı Yol Yardım Operasyonu',
    category: 'Yol Yardım',
    location: 'Mezitli Sahil',
    date: 'Şubat 2026',
    description: 'Lastik arızası sebebiyle mahsur kalan araca yerinde müdahale edilerek güvenli bölgeye sevki sağlanmıştır.',
    image: '/image/resim8.png'
  },
  {
    title: 'Lüks Araç Sevkiyatı',
    category: 'Hassas Taşıma',
    location: 'Viranşehir',
    date: 'Şubat 2026',
    description: 'Sıfır km aracın, bayiden adrese özel ekipmanlar kullanılarak transferi tamamlanmıştır.',
    image: '/image/resim7.png'
  }
]
</script>