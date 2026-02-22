<template>
  <div class="bg-slate-50 min-h-screen pb-20">
    <section class="bg-slate-900 py-20 px-6">
      <div class="max-w-7xl mx-auto text-center">
        <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-6">Profesyonel Hizmetlerimiz</h1>
        <p class="text-slate-400 max-w-2xl mx-auto text-lg">
          Mersin genelinde her türlü araç ve durum için donanımlı araçlarımızla 7/24 hizmetinizdeyiz.
        </p>
      </div>
    </section>

    <section class="py-16 px-6">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="service in services" :key="service.title" 
             class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
          <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:bg-blue-600 group-hover:scale-110 transition-all">
            {{ service.icon }}
          </div>
          <h3 class="text-xl font-bold mb-4 text-slate-900 border-b border-slate-50 pb-2">{{ service.title }}</h3>
          <p class="text-slate-500 text-sm leading-relaxed mb-6 h-12 overflow-hidden">{{ service.desc }}</p>
          <ul class="space-y-3">
            <li v-for="item in service.sub" :key="item" class="flex items-center gap-3 text-xs font-semibold text-slate-600">
              <span class="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span> 
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="px-6">
      <div class="max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-blue-700 rounded-[2rem] p-10 md:p-16 text-center text-white shadow-2xl shadow-blue-200">
        <h2 class="text-3xl md:text-4xl font-bold mb-6">İhtiyacınız Olan Hizmeti Bulamadınız mı?</h2>
        <p class="mb-10 text-blue-100 text-lg">Özel taşıma talepleriniz için bize ulaşın, anında fiyat teklifi verelim.</p>
        <a href="tel:+905403003020" class="bg-white text-blue-700 px-12 py-4 rounded-2xl font-black text-xl hover:bg-slate-100 transition-all shadow-lg active:scale-95 inline-flex items-center gap-3">
          📞 0540 300 30 20
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
const services = [
  { 
    icon: '🚗', 
    title: 'Oto Çekici', 
    desc: 'Binek ve hafif ticari araçlarınız için şehir içi ve şehirler arası profesyonel taşıma.',
    sub: ['7/24 Acil Çekici', 'Hasarsız Taşıma Garantisi', 'Şehirler Arası Nakil']
  },
  { 
    icon: '🏍️', 
    title: 'Motosiklet Taşıma', 
    desc: 'Motosikletinize özel ekipmanlarımızla güvenli ve sarsıntısız transfer sağlıyoruz.',
    sub: ['Özel Sabitleme Aparatları', 'Hızlı Teslimat', 'Tüm Model Uyumluluğu']
  },
  { 
    icon: '🔋', 
    title: 'Yol Yardım', 
    desc: 'Akü takviyesi, lastik değişimi veya yakıt bitmesi gibi durumlarda yerinde müdahale.',
    sub: ['Akü Takviye (Jump Start)', 'Yerinde Lastik Değişimi', 'Kapı Açma Hizmeti']
  },
  { 
    icon: '🏖️', 
    title: 'Tatil Bölgesi Desteği', 
    desc: 'Mersin sahilleri ve yayla yollarında konumunuza en yakın çekiciyi yönlendiriyoruz.',
    sub: ['Konumla Hızlı Bulma', 'Yayla Yolları Erişimi', 'Turistik Bölge Desteği']
  }
]
</script>