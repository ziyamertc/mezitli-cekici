<template>
  <footer class="bg-slate-950 text-slate-400 py-16 px-6 border-t border-slate-900">
    <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      
      <div class="col-span-1 lg:col-span-1">
        <div class="flex items-center gap-2 mb-6">
          <div class="w-15 h-15 rounded flex items-center justify-center text-white font-bold"> <img src="/image/logo.png" alt=""></div>
          <span class="text-white font-bold text-xl tracking-tight"></span>
        </div>
        <p class="text-sm leading-relaxed mb-6">
          Mersin ve Mezitli bölgesinde 7/24 profesyonel oto çekici, yol yardım ve araç kurtarma hizmetleri sunuyoruz. Güvenilir ve hızlı çözümün adresi.
        </p>
        <div class="flex gap-4">
  <a 
    href="https://instagram.com/ramazanozbay33" 
    target="_blank" 
    class="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-[#E1306C] transition-all duration-300 shadow-lg group"
  >
    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 448 512">
      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/>
    </svg>
  </a>

  <a 
    href="https://www.facebook.com/ramazan.ozbay.715032" 
    target="_blank" 
    class="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-[#1877F2] transition-all duration-300 shadow-lg group"
  >
    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 320 512">
      <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/>
    </svg>
  </a>
</div>
      </div>

      <div>
        <h4 class="text-white font-bold mb-6 uppercase tracking-wider text-sm">Hizmet Alanları</h4>
        <ul class="space-y-3 text-sm">
          <li><NuxtLink to="/hizmetler" class="hover:text-blue-500 transition-colors">Oto Çekici</NuxtLink></li>
          <li><NuxtLink to="/hizmetler" class="hover:text-blue-500 transition-colors">Yol Yardım</NuxtLink></li>
          <li><NuxtLink to="/hizmetler" class="hover:text-blue-500 transition-colors">Motosiklet Taşıma</NuxtLink></li>
          
        </ul>
      </div>

      <div>
        <h4 class="text-white font-bold mb-6 uppercase tracking-wider text-sm">Kurumsal</h4>
        <ul class="space-y-3 text-sm">
          <li><NuxtLink to="/" class="hover:text-blue-500 transition-colors">Ana Sayfa</NuxtLink></li>
          <li><NuxtLink to="/hakkimizda" class="hover:text-blue-500 transition-colors">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/hizmetler" class="hover:text-blue-500 transition-colors">Hizmetler</NuxtLink></li>
          <li><NuxtLink to="/referanslar" class="hover:text-blue-500 transition-colors">Referanslar</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h4 class="text-white font-bold mb-6 uppercase tracking-wider text-sm">Bize Ulaşın</h4>
        <div class="space-y-4">
          <div class="flex items-start gap-3">
            <span class="text-blue-500 mt-1">📍</span>
            <p class="text-sm">Mezitli, Mersin <br /> <span class="text-xs text-slate-500">7/24 Hizmet Bölgesi</span></p>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-blue-500">📞</span>
            <a href="tel:+905403003020" class="text-sm font-bold text-white hover:text-blue-500 transition-colors">0540 300 30 20</a>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] uppercase tracking-widest font-semibold">
      <p>© 2026 Mezitli Çekici - Tüm Hakları Saklıdır.</p>
      <div class="flex gap-6">
        <NuxtLink to="/gizlilik-politikasi" class="hover:text-white transition-colors">KVKK ve Gizlilik Politikası</NuxtLink>
        <NuxtLink to="https://www.instagram.com/ziyamertc/" class="hover:text-white transition-colors">@ziyamertc</NuxtLink>
      </div>
    </div>
  </footer>
</template>