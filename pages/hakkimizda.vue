<template>
  <div class="bg-white min-h-screen pb-20">
    <section class="relative bg-slate-900 py-24 px-6 overflow-hidden">
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
      </div>
      
      <div class="max-w-7xl mx-auto relative z-10 text-center">
        <span class="text-blue-500 font-bold uppercase tracking-[0.3em] text-sm mb-4 block">Kurumsal</span>
        <h1 class="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
          Mezitli'nin Öncü <br class="hidden md:block" /> <span class="text-blue-500 italic">Çözüm Merkezi</span>
        </h1>
        <p class="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-medium">
          Modern donanımı ve bölgesel hakimiyeti ile Mezitli Çekici, Mersin yollarında güvenin ve hızın tek adresi olarak hizmet vermektedir.
        </p>
      </div>
    </section>

    <section class="py-24 px-6 max-w-7xl mx-auto">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div class="relative group">
          <div class="absolute -inset-4 bg-blue-600/5 rounded-[2.5rem] scale-95 group-hover:scale-100 transition-transform duration-500"></div>
          <div class="relative bg-slate-100 rounded-[2rem] overflow-hidden aspect-[4/5] md:aspect-square border border-slate-200 shadow-2xl flex items-center justify-center bg-[url('/image/resim2.png')] bg-cover bg-center">
             <div class="absolute inset-0 bg-slate-900/10"></div>
            </div>
        </div>

        <div class="space-y-8">
          <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
            Mersin Yollarında <br /> <span class="text-blue-600 underline decoration-blue-100 underline-offset-8">Profesyonel Standartlar</span>
          </h2>
          <div class="space-y-6 text-slate-600 text-lg leading-relaxed font-medium">
            <p>
              Mezitli Çekici, kurulduğu günden bu yana Mersin ve çevre ilçelerinde sürücülere profesyonel oto kurtarma desteği sağlamaktadır. Marka, her çağrıyı sadece bir taşıma işi olarak değil, bir güvenlik sorumluluğu olarak ele almaktadır.
            </p>
            <p class="bg-slate-50 p-6 rounded-2xl border-l-4 border-slate-900 italic text-slate-700">
              "Teknoloji odaklı araç filosu ve sektörel uzmanlığı ile binek, ticari veya motosiklet fark etmeksizin tüm araçlar, hasarsız taşıma prensibiyle hedeflenen noktaya ulaştırılmaktadır."
            </p>
          </div>
        </div>
      </div>

      <div class="mt-32 grid md:grid-cols-3 gap-10">
        <div v-for="item in values" :key="item.title" class="p-10 bg-white rounded-[2rem] border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_60px_rgba(59,130,246,0.1)] transition-all duration-300 group">
          <div class="text-4xl mb-6 bg-slate-50 w-16 h-16 flex items-center justify-center rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
            {{ item.icon }}
          </div>
          <h3 class="text-xl font-black text-slate-900 mb-4">{{ item.title }}</h3>
          <p class="text-slate-500 leading-relaxed font-medium">{{ item.desc }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const values = [
  { 
    icon: '⚡', 
    title: 'Operasyonel Hız', 
    desc: 'Bölgesel lojistik avantajı kullanılarak, Mezitli genelinde sürücülere en geç 20 dakika içerisinde müdahale edilmesi hedeflenmektedir.' 
  },
  { 
    icon: '🛡️', 
    title: 'Kurumsal Güvence', 
    desc: 'Tüm taşıma ve kurtarma süreçleri, aracın mevcut durumunu koruma altına alan profesyonel ekipmanlar ve yöntemlerle gerçekleştirilmektedir.' 
  },
  { 
    icon: '📊', 
    title: 'Fiyat Politikası', 
    desc: 'Hizmet maliyetleri, şeffaflık ilkesi gereği önceden belirlenmekte ve süreç sonunda sürpriz ek maliyetlerin oluşmasına izin verilmemektedir.' 
  }
]
</script>