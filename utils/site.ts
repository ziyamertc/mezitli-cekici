export interface Service {
  slug: string
  title: string
  desc: string
  features: string[]
}

export interface Work {
  title: string
  category: string
  location: string
  description: string
  image: string
}

export interface Faq {
  q: string
  a: string
}

export const site = {
  name: 'Mezitli Çekici',
  legalName: 'Mezitli Çekici Oto Kurtarma',
  domain: 'https://mezitlicekici.com',
  phone: '+905403003020',
  phoneDisplay: '0540 300 30 20',
  whatsappNumber: '905403003020',
  address: {
    locality: 'Mezitli',
    region: 'Mersin',
    country: 'TR'
  },
  geo: {
    lat: '36.7588',
    lng: '34.5085'
  },
  instagram: 'https://instagram.com/ramazanozbay33',
  facebook: 'https://www.facebook.com/ramazan.ozbay.715032'
}

export const whatsappUrl = (
  text = 'Merhaba, Mezitli Çekici hizmeti hakkında bilgi almak istiyorum.'
) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`

export const navItems = [
  { name: 'Ana Sayfa', path: '/' },
  { name: 'Hizmetler', path: '/hizmetler' },
  { name: 'Hakkımızda', path: '/hakkimizda' },
  { name: 'Referanslar', path: '/referanslar' },
  { name: 'KVKK', path: '/gizlilik-politikasi' }
]

export const services: Service[] = [
  {
    slug: 'oto-cekici',
    title: 'Oto Çekici & Araç Taşıma',
    desc: 'Binek ve hafif ticari araçlarınızı şehir içi ve şehirler arası mesafelerde platformlu çekicimizle hasarsız şekilde taşıyoruz.',
    features: [
      '7/24 acil çekici hizmeti',
      'Hasarsız taşıma prensibi',
      'Şehir içi ve şehirler arası nakil',
      'Arızalı ve hasarlı araç taşıma'
    ]
  },
  {
    slug: 'motosiklet-tasima',
    title: 'Motosiklet Taşıma',
    desc: 'Motosikletinizi özel sabitleme aparatlarıyla güvenli ve sarsıntısız şekilde hedef noktaya ulaştırıyoruz.',
    features: [
      'Özel sabitleme kayışları',
      'Tüm model ve markalar',
      'Şehir içi hızlı teslim',
      'Koleksiyon motosikletlere özen'
    ]
  },
  {
    slug: 'yol-yardim',
    title: 'Yol Yardım',
    desc: 'Akü takviyesi, lastik değişimi, yakıt ikmali veya kapı açma gibi ihtiyaçlarda bulunduğunuz noktaya geliyoruz.',
    features: [
      'Akü takviye (jump start)',
      'Yerinde lastik değişimi',
      'Yakıt ikmali desteği',
      'Kapı açma yardımı'
    ]
  },
  {
    slug: 'kaza-acil-kurtarma',
    title: 'Kaza & Acil Kurtarma',
    desc: 'Maddi hasarlı, takla atmış veya yol dışında kalmış araçlar için hızlı ve güvenli kurtarma operasyonu düzenliyoruz.',
    features: [
      'Maddi hasarlı araç kurtarma',
      'Yol dışı araç çıkarma',
      'Gece ve olumsuz hava koşulları',
      'Olay yerinde güvenlik önlemleri'
    ]
  },
  {
    slug: 'hassas-luks-tasima',
    title: 'Hassas & Lüks Araç Taşıma',
    desc: 'Lüks, klasik ve koleksiyon araçlarınızı ekstra özenle, çizik ve hasar riski olmadan taşıyoruz.',
    features: [
      'Lüks SUV ve sedan sevkiyatı',
      'Vintage ve klasik araçlar',
      'Çok noktalı sabitleme',
      'Servis ve galeri teslimi'
    ]
  },
  {
    slug: 'sehirler-arasi-nakil',
    title: 'Şehirler Arası Nakliye',
    desc: "Mersin'den Türkiye'nin her noktasına planlı, güvenli ve zamanında araç taşıma hizmeti sunuyoruz.",
    features: [
      "Mersin çıkışlı tüm iller",
      'Planlı teslim programı',
      'Yol boyunca bilgilendirme',
      'Kurumsal filo çözümleri'
    ]
  }
]

export const districts = [
  'Mezitli',
  'Toroslar',
  'Yenişehir',
  'Akdeniz',
  'Tarsus',
  'Erdemli',
  'Silifke',
  'Anamur',
  'Mut',
  'Bozyazı',
  'Aydıncık',
  'Gülnar',
  'Çamlıyayla'
]

export const neighborhoods = [
  'Kuyuluk',
  'Davultepe',
  'Huzurkent',
  'Tece',
  'Viranşehir',
  'Eski Mezitli',
  'Yeni Mezitli',
  '2. Çevre Yolu',
  'Mezitli Sahil'
]

export const works: Work[] = [
  {
    title: 'Lüks Spor Araç Taşıma',
    category: 'Oto Çekici',
    location: 'Mezitli',
    description: 'Şehir içinde arızalanan lüks spor aracın platformlu çekicimizle hasarsız taşınması.',
    image: '/image/resim1.png'
  },
  {
    title: 'Gece Yarısı Yol Yardım Operasyonu',
    category: 'Yol Yardım',
    location: 'Mezitli Sahil',
    description: 'Gece saatlerinde yolda kalan araca hızlı müdahale ve güvenli noktaya sevkiyat.',
    image: '/image/resim8.png'
  },
  {
    title: 'Lüks SUV Sevkiyatı',
    category: 'Hassas Taşıma',
    location: 'Mersin',
    description: 'Yüksek değerli SUV aracın özenli sabitleme ile servis noktasına teslimi.',
    image: '/image/resim5.png'
  },
  {
    title: 'Maddi Hasarlı Araç Kurtarma',
    category: 'Kaza & Kurtarma',
    location: 'Mersin',
    description: 'Kaza sonrası hareket edemeyen aracın güvenli şekilde kurtarılıp taşınması.',
    image: '/image/resim4.png'
  },
  {
    title: 'Vintage Araç Taşıma',
    category: 'Hassas Taşıma',
    location: 'Mersin',
    description: 'Klasik ve koleksiyon değeri taşıyan aracın ekstra özenle nakli.',
    image: '/image/resim7.png'
  },
  {
    title: 'Traktör ve Otomobil Taşıma',
    category: 'Oto Çekici',
    location: 'Mersin',
    description: 'Traktör ve binek aracın aynı operasyonda güvenle taşınması.',
    image: '/image/resim3.png'
  },
  {
    title: 'Servise Araç Teslimi',
    category: 'Oto Çekici',
    location: 'Mersin',
    description: 'Arızalanan binek aracın yetkili servise hasarsız şekilde teslimi.',
    image: '/image/resim6.png'
  },
  {
    title: 'Şehirler Arası Araç Nakli',
    category: 'Şehirler Arası',
    location: 'Mersin',
    description: 'Yol kenarında kalan aracın planlı şekilde hedef noktaya ulaştırılması.',
    image: '/image/resim2.png'
  }
]

export const faqs: Faq[] = [
  {
    q: "Mezitli'de çekici ne kadar sürede gelir?",
    a: "Mezitli ve yakın çevresine ortalama 15-20 dakika içinde ulaşmayı hedefliyoruz. Konumunuza ve trafik yoğunluğuna göre bu süre değişebilir; aradığınız anda konumunuza en yakın çekici yönlendirilir."
  },
  {
    q: '7/24 hizmet veriyor musunuz?',
    a: 'Evet. Haftanın 7 günü, günün 24 saati telefon ve WhatsApp üzerinden bize ulaşabilirsiniz. Gece, hafta sonu ve resmi tatillerde de kesintisiz hizmet veriyoruz.'
  },
  {
    q: 'Hangi bölgelere çekici hizmeti veriyorsunuz?',
    a: "Başta Mezitli olmak üzere Mersin'in tüm ilçelerine (Toroslar, Yenişehir, Akdeniz, Tarsus, Erdemli, Silifke, Anamur, Mut ve diğerleri) hizmet veriyoruz. Ayrıca şehirler arası araç nakli de yapıyoruz."
  },
  {
    q: 'Çekici ücreti nasıl belirlenir?',
    a: 'Ücret; aracın konumu, hedef mesafe, araç tipi (binek, ticari, motosiklet) ve kurtarma durumuna göre belirlenir. Çekici yola çıkmadan önce net fiyat bilgisi paylaşılır; sonradan ek ücret talep edilmez.'
  },
  {
    q: 'Aracım taşınırken hasar görür mü?',
    a: 'Araçlarımız platformlu ve profesyonel ekipmanlarla donatılmıştır. Aracınız uygun sabitleme yöntemleriyle, hasarsız taşıma prensibiyle hedefe ulaştırılır.'
  },
  {
    q: 'Motosikletimi veya lüks aracımı taşıyor musunuz?',
    a: 'Evet. Motosikletler için özel sabitleme aparatları; lüks, klasik ve koleksiyon araçlar için ek özenli taşıma yöntemleri kullanıyoruz.'
  },
  {
    q: 'Kaza sonrası aracımı çekebilir misiniz?',
    a: 'Maddi hasarlı, takla atmış veya hareket edemeyecek durumdaki araçlar için hızlı kurtarma ve çekme hizmeti sağlıyoruz. Güvenlik önlemlerini alarak aracınızı güvenli bir noktaya taşıyoruz.'
  }
]

export const values = [
  {
    icon: 'bolt',
    title: 'Hızlı Ulaşım',
    desc: "Mezitli'nin her noktasına ortalama 15-20 dakikada ulaşmayı hedefliyoruz."
  },
  {
    icon: 'shield',
    title: 'Güvenilir Taşıma',
    desc: 'Profesyonel ekipman ve doğru sabitleme ile hasarsız taşıma prensibi.'
  },
  {
    icon: 'wallet',
    title: 'Şeffaf Fiyat',
    desc: 'Yola çıkmadan önce net fiyat bilgisi; sürpriz ek ücret yok.'
  },
  {
    icon: 'clock',
    title: '7/24 Destek',
    desc: 'Gece, hafta sonu ve tatil günleri dahil kesintisiz hizmet.'
  }
]

export const steps = [
  {
    icon: 'phone',
    title: 'Arayın veya Yazın',
    desc: '7/24 telefon hattımızdan veya WhatsApp üzerinden bize ulaşın.'
  },
  {
    icon: 'message',
    title: 'Bilgiyi Paylaşın',
    desc: 'Aracınızın konumunu, tipini ve durumunu kısaca anlatın.'
  },
  {
    icon: 'truck',
    title: 'Çekici Yola Çıksın',
    desc: 'Konumunuza en yakın çekici yönlendirilir, tahmini varış süresi bildirilir.'
  },
  {
    icon: 'checkCircle',
    title: 'Güvenle Teslim',
    desc: 'Aracınız istediğiniz servise veya adrese hasarsız şekilde ulaştırılır.'
  }
]

export const stats = [
  { value: '7/24', label: 'Kesintisiz Hizmet' },
  { value: '15-20 dk', label: 'Ortalama Varış Süresi' },
  { value: '13 İlçe', label: 'Mersin Geneli Hizmet Ağı' },
  { value: 'Türkiye', label: 'Şehirler Arası Nakil' }
]

export const heroTrust = [
  '7/24 Kesintisiz Hizmet',
  'Platformlu Çekici',
  'Hasarsız Taşıma Prensibi'
]
