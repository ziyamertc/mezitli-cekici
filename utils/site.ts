export interface Faq {
  q: string
  a: string
}

export interface Service {
  slug: string
  title: string
  seoTitle: string
  seoDescription: string
  h1: string
  highlight: string
  intro: string
  desc: string
  details: string[]
  features: string[]
  faq: Faq[]
  image: string
  imageAlt: string
}

export interface Work {
  title: string
  category: string
  location: string
  description: string
  image: string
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
    seoTitle: 'Mersin Oto Çekici | 7/24 Araç Çekme ve Taşıma',
    seoDescription:
      "Mersin'de 7/24 oto çekici ve araç taşıma hizmeti. Arızalı veya hasarlı aracınızı platformlu çekicimizle hasarsız taşıyoruz. Hemen arayın: 0540 300 30 20.",
    h1: "Mersin'de 7/24 oto çekici ve araç taşıma",
    highlight: 'oto çekici',
    intro:
      'Mersin genelinde arıza, kaza veya çalışmama durumunda kalan binek ve hafif ticari araçlarınızı platformlu çekicimizle, belirlediğiniz noktaya hasarsız şekilde ulaştırıyoruz.',
    desc: 'Binek ve hafif ticari araçlarınızı şehir içi ve şehirler arası mesafelerde platformlu çekicimizle hasarsız şekilde taşıyoruz.',
    details: [
      "Mezitli merkezli hizmetimizle Mersin'in tüm ilçelerinde oto çekici desteği sunuyoruz. Aracınızın bulunduğu noktaya ulaştıktan sonra platforma güvenli şekilde alınır, uygun sabitleme ekipmanıyla sabitlenir ve taşıma süreci başlar.",
      "Şehir içi kısa mesafelerden şehirler arası nakle kadar her talebi önceden planlıyoruz. Arızalı, hasarlı, aküsü bitmiş veya lastiği patlamış araçlar için konumunuza göre en uygun yöntemi belirliyor, yola çıkmadan önce net fiyat bilgisi paylaşıyoruz."
    ],
    features: [
      '7/24 acil oto çekici hizmeti',
      'Platformlu çekici ile taşıma',
      'Hasarsız taşıma ve güvenli sabitleme',
      'Şehir içi ve şehirler arası nakil'
    ],
    faq: [
      {
        q: "Mersin'de oto çekici çağırmak için hangi bilgileri paylaşmalıyım?",
        a: 'Aracınızın konumunu (mahalle, cadde veya konum bağlantısı), marka-modelini, çalışıp çalışmadığını ve hedef noktayı paylaşmanız yeterlidir. Telefon veya WhatsApp üzerinden 7/24 ulaşabilirsiniz.'
      },
      {
        q: 'Çalışmayan veya tekerleği kilitli araç çekilebilir mi?',
        a: 'Evet. Çalışmayan, vitesi kilitlenen veya tekerleği dönmeyen araçlar kaydırma ve kaldırma yöntemleriyle platforma alınır. İşlem sırasında aracın zarar görmemesi için uygun ekipman kullanılır.'
      },
      {
        q: "Aracımı Mersin'den başka bir ile taşıyor musunuz?",
        a: "Evet. Şehirler arası araç nakli taleplerinizi planlı şekilde karşılıyoruz. Mesafe ve araç tipine göre net fiyat bilgisi önceden paylaşılır."
      }
    ],
    image: '/image/resim1.png',
    imageAlt: "Mezitli Çekici platformlu çekiciyle Mersin'de lüks otomobil taşıyor"
  },
  {
    slug: 'motosiklet-tasima',
    title: 'Motosiklet Taşıma',
    seoTitle: 'Mersin Motosiklet Taşıma | 7/24 Güvenli Motosiklet Çekici',
    seoDescription:
      "Mersin'de motosiklet taşıma ve çekici hizmeti. Motosikletinizi özel sabitleme kayışlarıyla, hasarsız şekilde hedef noktaya ulaştırıyoruz: 0540 300 30 20.",
    h1: "Mersin'de motosiklet taşıma ve güvenli çekici hizmeti",
    highlight: 'motosiklet taşıma',
    intro:
      'Mersin genelinde arızalanan, kazalı veya yeni alınan motosikletleri özel sabitleme aparatlarıyla, sarsıntıya karşı koruyarak hedef noktaya ulaştırıyoruz.',
    desc: 'Motosikletinizi özel sabitleme aparatlarıyla güvenli ve sarsıntısız şekilde hedef noktaya ulaştırıyoruz.',
    details: [
      'Motosiklet taşımacılığında en önemli unsur doğru sabitlemedir. Motosikletiniz platforma alınmadan önce lastik ve gövde bağlantı noktaları kontrol edilir; ön ve arka tekerlekten çapraz kayışlarla sabitlenerek taşıma güvenli hale getirilir.',
      "Şehir içi teslimlerin yanı sıra şehirler arası motosiklet taşıma taleplerini de planlıyoruz. Mekanik arıza, lastik patlaması, yakıt bitmesi veya kaza sonrası motosikletinizi Mezitli, Yenişehir, Toroslar, Akdeniz, Tarsus ve diğer Mersin ilçelerinden alabiliriz."
    ],
    features: [
      'Özel sabitleme kayışları',
      'Tüm model ve markalar',
      'Şehir içi ve şehirler arası teslim',
      'Koleksiyon motosikletlere özen'
    ],
    faq: [
      {
        q: 'Motosikletim yolda kaldı, nasıl taşınır?',
        a: 'Motosikletinizi güvenli bir noktaya aldıktan sonra konumunuzu ve motosikletin durumunu paylaşmanız yeterlidir. Platformlu çekicimizle bulunduğunuz noktaya gelir, motosikleti uygun sabitleme ekipmanıyla yükleriz.'
      },
      {
        q: 'Koleksiyon veya yarış motosikleti taşıyor musunuz?',
        a: 'Evet. Koleksiyon değeri taşıyan, modifiye edilmiş veya yarış motosikletleri için ek özenli sabitleme yöntemleri kullanıyoruz. Taşıma öncesinde motosikletin özelliklerini paylaşmanız yeterlidir.'
      },
      {
        q: 'Motosiklet taşıma ücreti neye göre belirlenir?',
        a: 'Ücret; alım noktası, teslim noktası, mesafe ve motosikletin tipine göre belirlenir. Yola çıkmadan önce net fiyat bilgisi paylaşılır.'
      }
    ],
    image: '/image/resim2.png',
    imageAlt: "Mezitli Çekici platformlu çekici Mersin'de taşıma hizmetinde"
  },
  {
    slug: 'yol-yardim',
    title: 'Yol Yardım',
    seoTitle: 'Mersin Yol Yardım | 7/24 Akü, Lastik ve Yakıt Desteği',
    seoDescription:
      "Mersin'de 7/24 yol yardım: akü takviyesi, lastik değişimi, yakıt ikmali ve araç açma. Mezitli Çekici ile bulunduğunuz noktaya ulaşıyoruz: 0540 300 30 20.",
    h1: "Mersin'de 7/24 yol yardım hizmeti",
    highlight: 'yol yardım',
    intro:
      'Mersin genelinde akü bitmesi, lastik patlaması, yakıt bitmesi veya araçtan kaynaklanan küçük arızalarda bulunduğunuz noktaya geliyor, yolda güvenle devam etmeniz için destek sunuyoruz.',
    desc: 'Akü takviyesi, lastik değişimi, yakıt ikmali veya kapı açma gibi ihtiyaçlarda bulunduğunuz noktaya geliyoruz.',
    details: [
      'Yol yardım çağrınızda aracın konumunu, sorunu ve araç tipini öğreniyoruz. Akü takviyesi, lastik değişimi, yakıt ikmali veya kapı açma gibi durumlarda gerekli ekipmanla bulunduğunuz noktaya ulaşıyoruz.',
      "Yerinde çözülemeyen arızalarda aracınızı platformlu çekicimizle en yakın yetkili servise veya belirlediğiniz adrese taşıyoruz. Gece, hafta sonu ve resmi tatillerde de hizmet kesintisiz devam eder."
    ],
    features: [
      'Akü takviye (jump start)',
      'Yerinde lastik değişimi',
      'Yakıt ikmali desteği',
      'Kapı açma yardımı'
    ],
    faq: [
      {
        q: 'Akü takviyesi yolda yapılabilir mi?',
        a: 'Evet. Aküsü biten aracınıza bulunduğunuz noktada takviye yapılır. Takviye sonrası araç çalışmazsa veya akü arızalıysa süreç hakkında bilgilendirilir, gerekirse çekici desteği sunulur.'
      },
      {
        q: 'Yakıtım bitti, yakıt getiriyor musunuz?',
        a: 'Evet. Bulunduğunuz noktaya uygun yakıt ikmali desteği sağlıyoruz. Güvenlik nedeniyle işlem öncesinde aracın dörtlü flaşörlerinin açık olması ve uygun bir noktada beklenmesi gerekir.'
      },
      {
        q: 'Yol yardım yerinde çözüm sağlamazsa ne olur?',
        a: 'Yerinde çözülemeyen durumlarda aracınız platformlu çekicimizle en yakın servise veya belirlediğiniz adrese taşınır. Böylece tek çağrıyla çekici için yeniden uğraşmanız gerekmez.'
      }
    ],
    image: '/image/resim8.png',
    imageAlt: 'Mezitli Çekici gece yol yardım hizmeti sırasında'
  },
  {
    slug: 'kaza-acil-kurtarma',
    title: 'Kaza & Acil Kurtarma',
    seoTitle: 'Mersin Kaza Kurtarma | 7/24 Acil Araç Kurtarma ve Çekici',
    seoDescription:
      "Mersin'de kaza sonrası maddi hasarlı, takla atmış veya yol dışı kalmış araçlar için 7/24 acil kurtarma ve çekici hizmeti: 0540 300 30 20.",
    h1: "Mersin'de kaza sonrası acil araç kurtarma",
    highlight: 'acil araç kurtarma',
    intro:
      'Maddi hasarlı, takla atmış veya yol dışında kalmış araçların güvenli şekilde kurtarılması ve taşınması için Mersin genelinde 7/24 destek sunuyoruz.',
    desc: 'Maddi hasarlı, takla atmış veya yol dışında kalmış araçlar için hızlı ve güvenli kurtarma operasyonu düzenliyoruz.',
    details: [
      "Kaza sonrası süreç, olay yerinin güvenli hale getirilmesiyle başlar. Aracın konumu, hasar durumu ve çevre koşulları değerlendirilir; aracın daha fazla zarar görmemesi için uygun kaldırma ve çekme yöntemi seçilir.",
      "D400, Mersin-Adana otoyolu ve şehir içi yollarda meydana gelen kazalarda hızlı ulaşım hedefliyoruz. Aracınız güvenli noktaya alındıktan sonra servis, otopark veya istediğiniz adrese hasarsız şekilde taşınır."
    ],
    features: [
      'Maddi hasarlı araç kurtarma',
      'Yol dışı araç çıkarma',
      'Gece ve olumsuz hava koşulları',
      'Olay yerinde güvenlik önlemleri'
    ],
    faq: [
      {
        q: 'Kaza sonrası önce ne yapmalıyım?',
        a: "Öncelikle can güvenliğinizi sağlayın, aracın dörtlü flaşörlerini yakın ve reflektörünüzü yerleştirin. Gerekiyorsa 112 Acil'i arayın. Ardından bizi arayarak konumunuzu ve aracın durumunu paylaşın."
      },
      {
        q: 'Takla atmış veya devrilmiş araç kurtarılabilir mi?',
        a: 'Evet. Takla atmış, devrilmiş veya yol dışına çıkmış araçlar için uygun kurtarma ekipmanı ve yöntemi belirlenir. Olay yerinde güvenlik önlemleri alındıktan sonra araç güvenli şekilde kaldırılır.'
      },
      {
        q: 'Kaza yerine ne kadar sürede ulaşırsınız?',
        a: "Mezitli ve yakın çevresinde ortalama 15-20 dakika içinde ulaşmayı hedefliyoruz. Diğer ilçelerde varış süresi mesafeye, trafiğe ve hava koşullarına göre değişir; talebinizde güncel bilgi paylaşılır."
      }
    ],
    image: '/image/resim4.png',
    imageAlt: 'Mezitli Çekici kaza sonrası hasarlı aracı kurtarma operasyonu'
  },
  {
    slug: 'hassas-luks-tasima',
    title: 'Hassas & Lüks Araç Taşıma',
    seoTitle: "Mersin Lüks ve Hassas Araç Taşıma | Platformlu Çekici",
    seoDescription:
      "Mersin'de lüks, klasik ve koleksiyon araçlar için özenli ve hasarsız taşıma. Platformlu çekici, çok noktalı sabitleme, 7/24 hizmet: 0540 300 30 20.",
    h1: "Mersin'de lüks ve hassas araç taşıma",
    highlight: 'hassas araç taşıma',
    intro:
      'Lüks, klasik, modifiye veya koleksiyon değeri taşıyan araçlarınızı çizik ve hasar riskini en aza indirecek şekilde, platformlu çekicimizle hedef noktaya ulaştırıyoruz.',
    desc: 'Lüks, klasik ve koleksiyon araçlarınızı ekstra özenle, çizik ve hasar riski olmadan taşıyoruz.',
    details: [
      'Hassas araç taşımacılığında her araç kendi özelliklerine göre değerlendirilir. Aracın alt yapısı, tekerlek ve gövde bağlantı noktaları kontrol edilir; platform üzerinde çok noktalı sabitleme ve yumuşak temas yüzeyleriyle taşıma hazırlanır.',
      'Lüks SUV ve sedanların yanı sıra vintage, klasik ve koleksiyon araçları da galeri, servis, fuar veya yeni sahibine teslim edilmek üzere taşıyoruz. Şehir içi ve şehirler arası taleplerde süreç önceden planlanır.'
    ],
    features: [
      'Lüks SUV ve sedan sevkiyatı',
      'Vintage ve klasik araçlar',
      'Çok noktalı sabitleme',
      'Servis ve galeri teslimi'
    ],
    faq: [
      {
        q: 'Lüks aracım için özel bir taşıma yöntemi uyguluyor musunuz?',
        a: 'Evet. Aracın tipi ve hassasiyetine göre sabitleme noktaları, temas yüzeyleri ve yükleme yöntemi ayrıca belirlenir. Platform üzerinde aracın hareket etmemesi için çok noktalı sabitleme kullanılır.'
      },
      {
        q: 'Klasik veya vintage aracımı taşıyor musunuz?',
        a: 'Evet. Klasik, vintage ve koleksiyon araçları için ek özenli taşıma yöntemleri uygulanır. Aracın özelliklerini önceden paylaşmanız planlamayı kolaylaştırır.'
      },
      {
        q: 'Aracım galeriye veya servise teslim edilir mi?',
        a: 'Evet. Aracınızı Mersin içinde veya şehirler arasında istediğiniz servise, galeriye, otoparka veya adrese teslim ediyoruz.'
      }
    ],
    image: '/image/resim5.png',
    imageAlt: "Mezitli Çekici platformlu çekiciyle Mersin'de lüks SUV taşıyor"
  },
  {
    slug: 'sehirler-arasi-nakil',
    title: 'Şehirler Arası Nakliye',
    seoTitle: "Mersin Şehirler Arası Araç Taşıma | Planlı Araç Nakli",
    seoDescription:
      "Mersin'den Türkiye'nin her iline planlı araç taşıma ve şehirler arası nakliye. Platformlu çekici, net fiyat ve süreç bilgilendirmesi: 0540 300 30 20.",
    h1: "Mersin'den şehirler arası araç nakliye hizmeti",
    highlight: 'şehirler arası araç',
    intro:
      "Mersin'den Türkiye'nin farklı illerine, planlı program dahilinde platformlu çekicimizle araç taşıma hizmeti sunuyoruz. Teslim öncesi süreç ve fiyat net şekilde paylaşılır.",
    desc: "Mersin'den Türkiye'nin her noktasına planlı, güvenli ve zamanında araç taşıma hizmeti sunuyoruz.",
    details: [
      'Şehirler arası araç naklinde güzergâh, mesafe, araç tipi ve teslim zamanı birlikte planlanır. Mersin çıkışlı taleplerde aracınız platforma güvenle alınır, uygun sabitleme yapılır ve yolculuk boyunca süreç hakkında bilgilendirilirsiniz.',
      "Aracınızı Türkiye'nin dilediğiniz ilindeki adrese, servise veya galeriye teslim ediyoruz. Kurumsal filo taşımaları, yeni araç sevkiyatları ve tek seferlik nakil talepleri için bize 7/24 ulaşabilirsiniz."
    ],
    features: [
      "Mersin çıkışlı tüm iller",
      'Planlı teslim programı',
      'Yol boyunca bilgilendirme',
      'Kurumsal filo çözümleri'
    ],
    faq: [
      {
        q: "Mersin'den hangi illere araç taşıyorsunuz?",
        a: "Türkiye'nin tüm illerine planlı nakil yapıyoruz. Güzergâh ve teslim süresi, hedef il ve adres bilgisiyle birlikte netleştirilir."
      },
      {
        q: 'Şehirler arası taşıma ne kadar sürer?',
        a: 'Süre; mesafe, güzergâh, mola planı ve teslim noktasına göre değişir. Yola çıkmadan önce tahmini teslim zamanı hakkında bilgi verilir.'
      },
      {
        q: 'Aracımı servise veya galeriye teslim edebilir misiniz?',
        a: "Evet. Mersin içinden veya diğer illerden aldığımız araçları anlaşmalı olunan servis, galeri ya da belirlediğiniz adrese teslim ediyoruz."
      }
    ],
    image: '/image/resim2.png',
    imageAlt: "Mezitli Çekici platformlu çekiciyle Mersin'den şehirler arası araç nakli"
  }
]

export interface District {
  slug: string
  name: string
  seoTitle: string
  seoDescription: string
  summary: string
  intro: string
  paragraphs: string[]
  places: string[]
  faq: Faq[]
}

export const districts: District[] = [
  {
    slug: 'mezitli',
    name: 'Mezitli',
    seoTitle: "Mezitli Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Mezitli'de 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti. Kuyuluk, Davultepe, Tece, Viranşehir ve Mezitli Sahil başta olmak üzere hızlı destek: 0540 300 30 20.",
    summary: "Merkez ilçemiz. Tüm mahallelerde 7/24 çekici, yol yardım ve araç kurtarma.",
    intro:
      "Mezitli Çekici olarak ilçenin tüm mahallelerinde 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti sunuyoruz. Merkez konumumuz sayesinde Mezitli'nin her noktasına ortalama 15-20 dakika içinde ulaşmayı hedefliyoruz.",
    paragraphs: [
      "Mezitli Sahil boyunca uzanan D400 karayolu, 2. Çevre Yolu ve ilçe merkezini birbirine bağlayan ana arterlerde günün her saatinde çekici desteği sağlıyoruz. Kuyuluk, Davultepe, Huzurkent, Tece, Viranşehir, Eski Mezitli ve Yeni Mezitli bölgelerinde arıza, kaza, akü bitmesi veya lastik patlaması durumlarında telefon ve WhatsApp üzerinden bize ulaşabilirsiniz.",
      "Mezitli'de çekici taleplerinizde aracınızın konumunu, marka-modelini ve durumunu paylaşmanız yeterlidir. Platformlu çekicimizle olay yerine ulaşır, aracınızı uygun sabitleme yöntemiyle yükler ve dilediğiniz servise, otoparka veya adrese hasarsız şekilde teslim ederiz."
    ],
    places: [
      'Mezitli Sahil',
      'Kuyuluk',
      'Davultepe',
      'Huzurkent',
      'Tece',
      'Viranşehir',
      'Eski Mezitli',
      'Yeni Mezitli',
      '2. Çevre Yolu'
    ],
    faq: [
      {
        q: "Mezitli'de çekici ne kadar sürede gelir?",
        a: "Mezitli ve yakın çevresine ortalama 15-20 dakika içinde ulaşmayı hedefliyoruz. Süre; konumunuza, trafik yoğunluğuna ve hava koşullarına göre değişebilir. Aradığınızda tahmini varış süresi paylaşılır."
      },
      {
        q: "Mezitli'nin hangi mahallelerine çekici gönderiyorsunuz?",
        a: "Kuyuluk, Davultepe, Huzurkent, Tece, Viranşehir, Eski Mezitli, Yeni Mezitli, 2. Çevre Yolu ve Mezitli Sahil başta olmak üzere Mezitli'nin tamamına hizmet veriyoruz."
      },
      {
        q: "Mezitli'de gece veya hafta sonu çekici çağırabilir miyim?",
        a: 'Evet. Haftanın 7 günü, günün 24 saati telefon ve WhatsApp hattımızdan bize ulaşabilirsiniz. Gece, hafta sonu ve resmi tatillerde de hizmet kesintisiz devam eder.'
      }
    ]
  },
  {
    slug: 'yenisehir',
    name: 'Yenişehir',
    seoTitle: "Yenişehir Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Yenişehir, Mersin'de 7/24 oto çekici, yol yardım ve araç kurtarma. Üniversite, marina, hastaneler ve D400 çevresine hızlı çekici desteği: 0540 300 30 20.",
    summary: "Üniversite, marina, hastaneler ve D400 çevresine hızlı çekici ve yol yardım.",
    intro:
      "Yenişehir'de arıza, kaza veya yolda kalma durumlarında 7/24 oto çekici ve yol yardım hizmeti sunuyoruz. Mezitli'ye komşu konumumuz sayesinde Yenişehir'in tüm mahallelerine hızlı şekilde ulaşıyoruz.",
    paragraphs: [
      "Yenişehir'in işlek cadde ve bulvarları, Mersin Üniversitesi çevresi, marina bölgesi, hastaneler ve D400 ile O-51 bağlantı yollarında yoğun trafikte kalan araçlara destek veriyoruz. Akü takviyesi, lastik değişimi veya yakıt ikmaliyle yerinde çözülemeyen durumlarda platformlu çekicimizle taşıma sağlıyoruz.",
      "Aracınızı Yenişehir'deki konumundan alarak istediğiniz servise, galeriye, otoparka ya da şehirler arası hedefe hasarsız şekilde ulaştırıyoruz. Talebinizi telefon veya WhatsApp üzerinden iletmeniz, size en yakın çekicinin yönlendirilmesi için yeterlidir."
    ],
    places: [
      'Mersin Üniversitesi Çiftlikköy Kampüsü',
      'Mersin Marina',
      'İsmet İnönü Bulvarı',
      'D400 Bağlantısı',
      'Kocatepe',
      'Barbaros Mahallesi',
      'Yenişehir Merkez'
    ],
    faq: [
      {
        q: "Yenişehir'de çekici çağırmak için hangi bilgiler gerekli?",
        a: 'Aracınızın konumunu (mahalle, cadde veya konum bağlantısı), marka-modelini, çalışıp çalışmadığını ve teslim edilecek adresi paylaşmanız yeterlidir.'
      },
      {
        q: "Yenişehir'de yol yardım hangi durumlarda yapılır?",
        a: 'Akü bitmesi, lastik patlaması, yakıt bitmesi ve kapı açma gibi durumlarda bulunduğunuz noktaya geliyoruz. Yerinde çözülemeyen arızalarda aracınızı çekicimizle servise veya istediğiniz adrese taşıyoruz.'
      },
      {
        q: "Yenişehir'den şehirler arası araç taşıyor musunuz?",
        a: "Evet. Yenişehir'deki konumundan aldığımız araçları Türkiye'nin dilediğiniz iline planlı şekilde taşıyoruz. Güzergâh ve teslim süresi önceden paylaşılır."
      }
    ]
  },
  {
    slug: 'toroslar',
    name: 'Toroslar',
    seoTitle: "Toroslar Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Toroslar, Mersin'de 7/24 oto çekici, yol yardım ve araç kurtarma. Mersin-Adana otoyolu, O-51/O-52 bağlantıları ve yüksek mahallelerde hızlı destek: 0540 300 30 20.",
    summary: "Otoyol bağlantıları, eğimli yollar ve tüm mahallelerde 7/24 çekici desteği.",
    intro:
      "Toroslar'ın merkez mahallelerinden yüksek rakımlı yerleşimlerine kadar 7/24 oto çekici ve yol yardım hizmeti veriyoruz. Dar sokaklar ve eğimli yollar için uygun yükleme yöntemlerini değerlendiriyoruz.",
    paragraphs: [
      "Toroslar'da araç arızaları, kış aylarında akü ve lastik sorunları, kaza sonrası kurtarma talepleri için Mersin-Adana otoyolu ve O-51/O-52 bağlantı yolları çevresinde hızlı destek sağlıyoruz. Yokuş ve virajlı güzergâhlarda aracın güvenliği için uygun sabitleme ekipmanı kullanılır.",
      "Toroslar'ın tüm mahallelerinden aldığımız araçları Mersin merkez, Yenişehir, Akdeniz ve diğer ilçelerdeki servis veya adreslere taşıyoruz. Platformlu çekicimizle çalışmayan ya da hasarlı araçların güvenle yüklenmesini sağlıyoruz."
    ],
    places: [
      'Mersin-Adana Otoyolu',
      'O-51 / O-52 Bağlantıları',
      'Halkkent',
      'Çağdaşkent',
      'Tozkoparan',
      'Yusuf Kılıç',
      'Toroslar Merkez'
    ],
    faq: [
      {
        q: "Toroslar'da eğimli veya dar sokaklardan araç çekilebilir mi?",
        a: 'Evet. Eğimli yollarda ve dar sokaklarda aracın konumu değerlendirilir; uygun kaydırma, kaldırma ve sabitleme yöntemleriyle araç platforma güvenle alınır.'
      },
      {
        q: "Toroslar'da kış aylarında çekici hizmeti veriyor musunuz?",
        a: 'Evet. Akü bitmesi, lastik patlaması ve yol tutuş sorunlarında kış koşullarında da 7/24 destek sağlıyoruz. Hava koşullarına göre varış süresi değişebilir.'
      },
      {
        q: "Toroslar'dan aldığınız aracı nereye teslim ediyorsunuz?",
        a: 'Aracınızı Mersin içindeki istediğiniz servise, galeriye veya adrese ya da şehirler arası hedef noktalara hasarsız şekilde taşıyoruz.'
      }
    ]
  },
  {
    slug: 'akdeniz',
    name: 'Akdeniz',
    seoTitle: "Akdeniz Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Akdeniz, Mersin'de 7/24 oto çekici, yol yardım ve araç kurtarma. Liman, sanayi bölgesi, D400 ve şehir merkezi çevresine hızlı çekici: 0540 300 30 20.",
    summary: "Liman, sanayi bölgesi ve şehir merkezi çevresinde hızlı çekici ve kurtarma.",
    intro:
      "Mersin'in merkez ilçelerinden Akdeniz'de 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti sunuyoruz. Liman, sanayi ve ticaret bölgelerinin yoğun trafiğinde hızlı çözüm üretiyoruz.",
    paragraphs: [
      "Akdeniz'de Mersin Limanı çevresi, sanayi siteleri, D400 ve şehir içi ana arterlerde günün her saatinde çekici desteği sağlıyoruz. Ticari araçlar, binek araçlar ve motosikletler için ayrı yükleme ve sabitleme yöntemleri uyguluyoruz.",
      "Arıza, kaza veya akü bitmesi gibi durumlarda konumunuza en yakın çekiciyi yönlendiriyor; aracınızı Akdeniz içindeki servis, otopark veya depolama alanlarına ya da şehir dışı hedeflere hasarsız şekilde taşıyoruz."
    ],
    places: [
      'Mersin Limanı Çevresi',
      'D400',
      'Sanayi Bölgesi',
      'Mersin Merkez',
      'Karaduvar',
      'Huzurkent',
      'Tırmıl'
    ],
    faq: [
      {
        q: "Akdeniz'de ticari araç çekici hizmeti veriyor musunuz?",
        a: 'Evet. Binek araçların yanı sıra hafif ticari araçlar ve motosikletler için de uygun yükleme ve sabitleme yöntemleriyle taşıma sağlıyoruz.'
      },
      {
        q: "Akdeniz'de gece çekici çağırabilir miyim?",
        a: 'Evet. 7/24 telefon ve WhatsApp hattımızdan bize ulaşabilirsiniz. Gece, hafta sonu ve resmi tatillerde de talebiniz karşılanır.'
      },
      {
        q: "Liman çevresinde yolda kalan aracım için ne yapmalıyım?",
        a: 'Aracınızı güvenli bir noktaya alın, dörtlü flaşörleri yakın ve konumunuzu bizimle paylaşın. Trafik yoğunluğuna göre size en yakın çekici yönlendirilir.'
      }
    ]
  },
  {
    slug: 'tarsus',
    name: 'Tarsus',
    seoTitle: "Tarsus Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Tarsus'ta 7/24 oto çekici, yol yardım ve araç kurtarma. D400, O-52, Adana-Mersin otoyolu ve organize sanayi çevresine hızlı çekici desteği: 0540 300 30 20.",
    summary: "D400, O-52 ve organize sanayi çevresinde 7/24 çekici ve yol yardım.",
    intro:
      "Tarsus'un merkez mahallelerinden organize sanayi bölgesine ve çevre yollarına kadar 7/24 oto çekici ve yol yardım hizmeti sunuyoruz.",
    paragraphs: [
      "Tarsus, Mersin'in doğusunda Adana ile sınır komşusu olan ve D400 ile O-52 otoyolunun kesiştiği önemli bir ulaşım noktasıdır. Şehir içi trafikte kalan, arızalanan veya kaza yapan araçlara Tarsus içinde ve çevre yollarda hızlı çekici desteği sağlıyoruz.",
      "Tarsus'tan aldığımız araçları Mersin merkez, Mezitli veya Adana yönündeki servis ve adreslere taşıyoruz. Yol yardım çağrılarınızda akü takviyesi, lastik değişimi ve yakıt ikmali gibi çözümleri yerinde sunuyor; gerektiğinde platformlu çekicimizle taşıma yapıyoruz."
    ],
    places: [
      'D400',
      'O-52 Otoyolu',
      'Tarsus Merkez',
      'Tarsus Organize Sanayi',
      'Şelale Bölgesi',
      'Kleopatra Kapısı Çevresi',
      'Adana Yolu'
    ],
    faq: [
      {
        q: "Tarsus'a ne kadar sürede çekici ulaşır?",
        a: "Varış süresi Mezitli merkezden olan mesafeye, trafiğe ve yol durumuna göre değişir. Aradığınızda konumunuza göre tahmini süre ve fiyat bilgisi paylaşılır."
      },
      {
        q: "Tarsus'tan Adana yönüne araç taşıyor musunuz?",
        a: "Evet. Tarsus ve çevresinden aldığımız araçları Adana dâhil Türkiye'nin dilediğiniz iline planlı şekilde taşıyoruz."
      },
      {
        q: "Tarsus organize sanayi bölgesinde çekici hizmeti var mı?",
        a: "Evet. Organize sanayi ve çevresindeki ticari araçlar için de 7/24 çekici ve yol yardım desteği sağlıyoruz."
      }
    ]
  },
  {
    slug: 'erdemli',
    name: 'Erdemli',
    seoTitle: "Erdemli Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Erdemli'de 7/24 oto çekici, yol yardım ve araç kurtarma. D400, Kızkalesi, Mezitli-Erdemli sahil hattı ve çevre yerleşimlere hızlı çekici: 0540 300 30 20.",
    summary: "D400, Kızkalesi ve sahil hattı boyunca 7/24 çekici ve yol yardım.",
    intro:
      "Erdemli'nin sahil ilçeleri, merkez mahalleleri ve D400 hattında 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti veriyoruz. Mezitli'ye yakın konumumuz sayesinde Erdemli'ye hızlı ulaşıyoruz.",
    paragraphs: [
      "Erdemli'nin sahil şeridi boyunca uzanan D400 karayolu, Kızkalesi ve çevre turistik noktalar yaz aylarında yoğun trafik alır. Bu güzergâhlarda arıza, lastik patlaması, akü bitmesi veya kaza durumlarında 7/24 yol yardım ve çekici desteği sağlıyoruz.",
      "Erdemli merkez, Kızkalesi, Ayaş, Kocahasanlı ve çevresindeki yerleşimlerden aldığımız araçları Mersin merkez veya Erdemli içindeki servis, otopark ve adreslere hasarsız şekilde taşıyoruz."
    ],
    places: [
      'D400',
      'Kızkalesi',
      'Erdemli Merkez',
      'Ayaş',
      'Kocahasanlı',
      'Arpaçbahşiş',
      'Kanlıdivane Çevresi'
    ],
    faq: [
      {
        q: "Erdemli'de sahil yolunda yolda kaldım, ne yapmalıyım?",
        a: 'Aracı güvenli bir alana çekin, dörtlü flaşörleri yakın ve reflektörünüzü yerleştirin. Ardından bizi arayıp konumunuzu paylaşın; size en yakın çekici yönlendirilir.'
      },
      {
        q: "Kızkalesi çevresine çekici gönderiyor musunuz?",
        a: 'Evet. Kızkalesi, Ayaş ve Erdemli sahil hattındaki tüm noktalara 7/24 çekici ve yol yardım hizmeti veriyoruz.'
      },
      {
        q: "Erdemli'den şehirler arası araç taşıyor musunuz?",
        a: "Evet. Erdemli'den aldığımız araçları Mersin merkez, diğer ilçeler veya Türkiye'nin farklı illerine planlı şekilde taşıyoruz."
      }
    ]
  },
  {
    slug: 'silifke',
    name: 'Silifke',
    seoTitle: "Silifke Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Silifke'de 7/24 oto çekici, yol yardım ve araç kurtarma. D400, D715, Taşucu, Göksu çevresi ve çevre yollara hızlı çekici desteği: 0540 300 30 20.",
    summary: "D400 ve D715 güzergâhları, Taşucu ve Göksu çevresinde 7/24 çekici.",
    intro:
      "Silifke ve çevresinde 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti sunuyoruz. D400 ve D715 güzergâhlarındaki araç sorunlarına hızlı destek veriyoruz.",
    paragraphs: [
      "Silifke, D400 sahil yolu ile D715 güzergâhının birleştiği; Taşucu, Göksu Deltası ve çevre yerleşimleri kapsayan geniş bir hizmet alanına sahiptir. Şehir içi ve çevre yollarda arızalanan, kaza yapan veya yolda kalan araçlara çekici desteği sağlıyoruz.",
      "Silifke'den aldığımız araçları Mersin merkeze, Erdemli'ye veya şehirler arası hedef noktalara platformlu çekicimizle taşıyoruz. Uzun mesafeli taleplerde güzergâh ve teslim süresi önceden planlanır."
    ],
    places: [
      'D400',
      'D715',
      'Taşucu',
      'Silifke Merkez',
      'Göksu Çevresi',
      'Atakent',
      'Uzuncaburç Yolu'
    ],
    faq: [
      {
        q: "Silifke'de çekici hizmeti hangi bölgeleri kapsıyor?",
        a: "Silifke merkez, Taşucu, Atakent, Göksu çevresi ve D400 ile D715 güzergâhındaki tüm noktalara 7/24 çekici ve yol yardım hizmeti veriyoruz."
      },
      {
        q: "Silifke'den Mersin merkeze araç taşıyor musunuz?",
        a: 'Evet. Silifke ve çevresinden aldığımız araçları Mersin merkez, Mezitli veya diğer ilçelerdeki servis ve adreslere hasarsız şekilde taşıyoruz.'
      },
      {
        q: "D715 güzergâhında yolda kalan aracım için destek alabilir miyim?",
        a: 'Evet. D715 ve çevre yollarda arıza, lastik patlaması veya kaza durumlarında bize 7/24 ulaşabilirsiniz. Konumunuza göre varış süresi ve fiyat bilgisi paylaşılır.'
      }
    ]
  },
  {
    slug: 'anamur',
    name: 'Anamur',
    seoTitle: "Anamur Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Anamur'da 7/24 oto çekici, yol yardım ve araç kurtarma. D400, Anamur Merkez, İskelesi, Bozyazı hattı ve çevre yollara güvenilir çekici: 0540 300 30 20.",
    summary: "D400, İskelesi ve Anamur merkez çevresinde planlı çekici ve yol yardım.",
    intro:
      "Mersin'in batı ucundaki Anamur'da 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti veriyoruz. Sahil yolu ve ilçe merkezindeki araç sorunlarında yanınızdayız.",
    paragraphs: [
      "Anamur, Mersin merkeze uzaklığı nedeniyle planlı ve güvenilir çekici hizmeti gerektiren ilçelerden biridir. D400 karayolu, Anamur Merkez, İskelesi ve çevre yollarında arıza, kaza veya lastik patlaması durumlarında destek sağlıyoruz.",
      "Anamur'dan aldığımız araçları Mersin merkez, Silifke, Erdemli veya şehirler arası hedeflere platformlu çekicimizle taşıyoruz. Uzun mesafeli taşımalarda süreç önceden planlanır, fiyat ve teslim zamanı net şekilde paylaşılır."
    ],
    places: [
      'D400',
      'Anamur Merkez',
      'Anamur İskelesi',
      'Anamur Kalesi Çevresi',
      'Bozyazı Yolu',
      'Ören',
      'Çarıklar'
    ],
    faq: [
      {
        q: "Anamur'a çekici ne kadar sürede ulaşır?",
        a: 'Anamur, Mezitli merkeze uzak bir ilçe olduğu için varış süresi mesafeye ve yol durumuna göre planlanır. Aradığınızda tahmini süre ve fiyat bilgisi paylaşılır.'
      },
      {
        q: "Anamur'dan Mersin merkeze araç taşıma yapıyor musunuz?",
        a: 'Evet. Anamur ve çevresinden aldığımız araçları Mersin merkez, Silifke, Erdemli veya diğer ilçelerdeki servis ve adreslere taşıyoruz.'
      },
      {
        q: "Anamur'da gece veya hafta sonu çekici hizmeti var mı?",
        a: 'Evet. Haftanın 7 günü, günün 24 saati telefon ve WhatsApp hattımızdan bize ulaşabilirsiniz.'
      }
    ]
  },
  {
    slug: 'mut',
    name: 'Mut',
    seoTitle: "Mut Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Mut'ta 7/24 oto çekici, yol yardım ve araç kurtarma. D715, Mut Merkez, Sertavul yolu ve Göksu vadisi çevresine güvenilir çekici: 0540 300 30 20.",
    summary: "D715, Sertavul yolu ve Göksu Vadisi çevresinde güvenilir çekici desteği.",
    intro:
      "Mersin'in kuzeyindeki Mut'ta 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti sunuyoruz. D715 güzergâhı ve ilçe merkezindeki araç sorunlarına hızlı çözüm üretiyoruz.",
    paragraphs: [
      "Mut, Silifke ile Karaman arasındaki D715 karayolu üzerinde yer alır; Göksu Vadisi ve Sertavul yönüne uzanan yollar araç arızalarına karşı dikkat gerektirir. Mut merkez ve çevresinde kalan araçlara yol yardımı ve platformlu çekici desteği sağlıyoruz.",
      "Mut'tan aldığımız araçları Silifke, Mersin merkez veya Karaman yönündeki servis ve adreslere taşıyoruz. Yokuşlu ve virajlı güzergâhlarda güvenli yükleme ve sabitleme yöntemleri uygulanır."
    ],
    places: [
      'D715',
      'Mut Merkez',
      'Göksu Vadisi',
      'Sertavul Yolu',
      'Karaman Yolu',
      'Silifke Yolu'
    ],
    faq: [
      {
        q: "Mut'ta çekici hizmeti hangi güzergâhları kapsıyor?",
        a: 'Mut merkez, D715, Göksu Vadisi, Sertavul yolu ve çevre yerleşimlerde 7/24 çekici ve yol yardım desteği sağlıyoruz.'
      },
      {
        q: "Mut'tan Karaman veya Silifke yönüne araç taşıyor musunuz?",
        a: 'Evet. Mut ve çevresinden aldığımız araçları Silifke, Mersin merkez, Karaman ve diğer şehirlerdeki servis ya da adreslere taşıyoruz.'
      },
      {
        q: "Sertavul yolu gibi yokuşlu güzergâhlarda çekici güvenli mi?",
        a: 'Evet. Yokuşlu ve virajlı yollarda aracın uygun ekipmanla platforma alınmasına ve çok noktalı sabitlemeye özen gösteriyoruz.'
      }
    ]
  },
  {
    slug: 'bozyazi',
    name: 'Bozyazı',
    seoTitle: "Bozyazı Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Bozyazı'da 7/24 oto çekici, yol yardım ve araç kurtarma. D400, Bozyazı Merkez, Tekeli, Melenia ve sahil hattına güvenilir çekici desteği: 0540 300 30 20.",
    summary: "D400 sahil hattı, Tekeli ve Bozyazı merkez çevresinde 7/24 çekici.",
    intro:
      "Bozyazı ve çevresinde 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti veriyoruz. Sahil boyunca uzanan D400 hattında araç sorunlarına destek oluyoruz.",
    paragraphs: [
      "Bozyazı, Anamur ile Aydıncık arasında sahil boyunca uzanan D400 karayolu üzerinde yer alır. İlçe merkezi, Tekeli, Melenia ve çevre yerleşimlerde arıza, akü bitmesi veya kaza durumlarında çekici desteği sağlıyoruz.",
      "Bozyazı'dan aldığımız araçları Mersin merkez, Anamur, Silifke veya şehirler arası hedeflere hasarsız şekilde taşıyoruz. Talebinizi iletirken konum ve araç durumunu paylaşmanız yeterlidir."
    ],
    places: [
      'D400',
      'Bozyazı Merkez',
      'Tekeli',
      'Melenia',
      'Sahil Hattı',
      'Anamur Yolu',
      'Aydıncık Yolu'
    ],
    faq: [
      {
        q: "Bozyazı'da çekici çağırmak için hangi bilgileri paylaşmalıyım?",
        a: 'Aracınızın konumunu, marka-modelini, çalışıp çalışmadığını ve teslim edilecek noktayı paylaşmanız yeterlidir. Telefon veya WhatsApp üzerinden 7/24 ulaşabilirsiniz.'
      },
      {
        q: "Bozyazı'dan Mersin merkeze araç taşıyor musunuz?",
        a: 'Evet. Bozyazı ve çevresinden aldığımız araçları Mersin merkez, Silifke, Anamur veya diğer ilçelerdeki adreslere taşıyoruz.'
      },
      {
        q: "Bozyazı sahil yolunda arıza yaptım, destek alabilir miyim?",
        a: 'Evet. D400 ve sahil hattında akü takviyesi, lastik değişimi ve çekici desteği sağlıyoruz. Aracı güvenli bir noktaya alıp konumunuzu bizimle paylaşın.'
      }
    ]
  },
  {
    slug: 'aydincik',
    name: 'Aydıncık',
    seoTitle: "Aydıncık Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Aydıncık'ta 7/24 oto çekici, yol yardım ve araç kurtarma. D400, Aydıncık Merkez, İncekum, Kelenderis ve sahil hattına güvenilir çekici: 0540 300 30 20.",
    summary: "D400, İncekum, Kelenderis ve Aydıncık merkez çevresinde 7/24 çekici.",
    intro:
      "Aydıncık'ta 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti sunuyoruz. D400 sahil yolu ve ilçe merkezindeki araç sorunlarına hızlı destek veriyoruz.",
    paragraphs: [
      "Aydıncık, Bozyazı ile Silifke arasında Akdeniz kıyısında yer alır; İncekum, Kelenderis ve Gilindire Mağarası çevresi yaz aylarında ziyaretçi trafiği alır. Bu güzergâhlarda arıza, lastik patlaması veya akü bitmesi durumlarında yanınıza geliyoruz.",
      "Aydıncık'tan aldığımız araçları Silifke, Mersin merkez veya çevre ilçelerdeki servis ve adreslere platformlu çekicimizle taşıyoruz. Güzergâh ve teslim süresi talebiniz sırasında netleştirilir."
    ],
    places: [
      'D400',
      'Aydıncık Merkez',
      'İncekum',
      'Kelenderis',
      'Gilindire Çevresi',
      'Gülnar Yolu',
      'Silifke Yolu'
    ],
    faq: [
      {
        q: "Aydıncık'ta çekici hizmeti hangi noktaları kapsıyor?",
        a: 'Aydıncık merkez, İncekum, Kelenderis, D400 sahil hattı ve çevre yerleşimlerde 7/24 çekici ve yol yardım desteği sağlıyoruz.'
      },
      {
        q: "Aydıncık'tan Silifke veya Mersin merkeze araç taşıyor musunuz?",
        a: 'Evet. Aydıncık ve çevresinden aldığımız araçları Silifke, Mersin merkez veya diğer ilçelerdeki servis ve adreslere hasarsız şekilde taşıyoruz.'
      },
      {
        q: "Aydıncık'ta gece yol yardım hizmeti veriyor musunuz?",
        a: 'Evet. Haftanın 7 günü, günün 24 saati telefon ve WhatsApp üzerinden bize ulaşabilirsiniz.'
      }
    ]
  },
  {
    slug: 'gulnar',
    name: 'Gülnar',
    seoTitle: "Gülnar Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Gülnar'da 7/24 oto çekici, yol yardım ve araç kurtarma. Gülnar Merkez, Taşeli Platosu, Aydıncık ve Silifke yollarına güvenilir çekici desteği: 0540 300 30 20.",
    summary: "Taşeli Platosu, Gülnar merkez ve dağ yollarında güvenli çekici desteği.",
    intro:
      "Toroslar'ın Taşeli Platosu'nda yer alan Gülnar'da 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti veriyoruz. Dağ yollarında güvenli taşıma için uygun ekipman kullanıyoruz.",
    paragraphs: [
      "Gülnar, denizden yaklaşık 950 metre yükseklikte, Akdeniz'e yaklaşık 32 km mesafede Taşeli Platosu üzerinde kurulmuş bir ilçedir. Virajlı dağ yolları ve mevsimsel hava koşulları nedeniyle araç arızalarında dikkatli ve planlı bir kurtarma süreci gerektirir.",
      "Gülnar merkez, Kayrak, Berendi ve çevre yerleşimlerden aldığımız araçları Aydıncık, Silifke veya Mersin merkezdeki servis ve adreslere taşıyoruz. Çekici yola çıkmadan önce güzergâh ve fiyat bilgisi paylaşılır."
    ],
    places: [
      'Gülnar Merkez',
      'Taşeli Platosu',
      'Kayrak',
      'Berendi',
      'Aydıncık Yolu',
      'Silifke Yolu',
      'Mut Yolu'
    ],
    faq: [
      {
        q: "Gülnar'ın dağ yollarında çekici hizmeti veriyor musunuz?",
        a: 'Evet. Gülnar merkez ve çevre yerleşimlerdeki virajlı dağ yollarında aracın güvenliği için uygun yükleme ve sabitleme yöntemleriyle çekici desteği sağlıyoruz.'
      },
      {
        q: "Gülnar'dan Aydıncık veya Silifke yönüne araç taşıyor musunuz?",
        a: 'Evet. Gülnar ve çevresinden aldığımız araçları Aydıncık, Silifke, Mersin merkez veya diğer hedeflere platformlu çekicimizle taşıyoruz.'
      },
      {
        q: "Gülnar'da kış koşullarında çekici çağırabilir miyim?",
        a: 'Evet. Kış aylarında akü bitmesi, lastik patlaması ve yol koşullarına bağlı sorunlarda 7/24 bize ulaşabilirsiniz. Varış süresi mesafeye ve hava koşullarına göre değişebilir.'
      }
    ]
  },
  {
    slug: 'camliyayla',
    name: 'Çamlıyayla',
    seoTitle: "Çamlıyayla Çekici | 7/24 Oto Çekici ve Yol Yardım – Mersin",
    seoDescription:
      "Çamlıyayla (Namrun)'da 7/24 oto çekici, yol yardım ve araç kurtarma. Yayla yolları, Tarsus bağlantısı ve kış koşullarında güvenilir çekici: 0540 300 30 20.",
    summary: "Yayla yolları, Tarsus bağlantısı ve Çamlıyayla merkez çevresinde 7/24 çekici.",
    intro:
      "Mersin'in yüksek rakımlı ilçesi Çamlıyayla'da 7/24 oto çekici, yol yardım ve araç kurtarma hizmeti sunuyoruz. Yayla yolları ve dağ güzergâhlarında güvenli taşıma sağlıyoruz.",
    paragraphs: [
      "Çamlıyayla, halk arasında Namrun olarak da bilinen, Tarsus'un kuzeyinde yüksek rakımda yer alan bir yayla ilçesidir. Yaz aylarında nüfusun belirgin şekilde artması nedeniyle yayla yollarında trafik yoğunlaşır; kış aylarında ise kar ve buzlanma araç sorunlarını artırır.",
      "Çamlıyayla merkez ve çevre yaylalarda kalan araçlara akü takviyesi, lastik değişimi ve çekici desteği sağlıyoruz. Aracınızı Tarsus, Mersin merkez veya istediğiniz servise güvenli şekilde ulaştırıyoruz."
    ],
    places: [
      'Çamlıyayla Merkez',
      'Namrun Kalesi Çevresi',
      'Yayla Yolları',
      'Tarsus Bağlantısı',
      'Kış Güzergâhları',
      'Çamlıyayla Yaylaları'
    ],
    faq: [
      {
        q: "Çamlıyayla'ya çekici ne kadar sürede ulaşır?",
        a: 'Çamlıyayla, Mezitli merkezden uzak ve yüksek rakımlı bir ilçe olduğu için varış süresi mesafeye, yol ve hava koşullarına göre planlanır. Aradığınızda güncel bilgi paylaşılır.'
      },
      {
        q: "Çamlıyayla'da kış aylarında çekici hizmeti var mı?",
        a: 'Evet. Kar ve buzlanma nedeniyle oluşan akü, lastik ve yol tutuş sorunlarında kış koşullarında da destek sağlıyoruz.'
      },
      {
        q: "Çamlıyayla'dan Tarsus veya Mersin merkeze araç taşıyor musunuz?",
        a: 'Evet. Çamlıyayla ve çevresinden aldığımız araçları Tarsus, Mersin merkez veya istediğiniz servis ve adreslere platformlu çekicimizle taşıyoruz.'
      }
    ]
  }
]

export const getService = (slug: string) => services.find((service) => service.slug === slug)

export const getDistrict = (slug: string) => districts.find((district) => district.slug === slug)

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
    a: "Başta Mezitli olmak üzere Mersin'in tüm ilçelerine (Toroslar, Yenişehir, Akdeniz, Tarsus, Erdemli, Silifke, Anamur, Mut, Bozyazı, Aydıncık, Gülnar ve Çamlıyayla) hizmet veriyoruz. Ayrıca şehirler arası araç nakli de yapıyoruz."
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
  },
  {
    q: "Mezitli'nin hangi mahallelerine hizmet veriyorsunuz?",
    a: 'Kuyuluk, Davultepe, Huzurkent, Tece, Viranşehir, Eski Mezitli, Yeni Mezitli, 2. Çevre Yolu ve Mezitli Sahil başta olmak üzere Mezitli genelinde hizmet veriyoruz. Mezitli dışında Mersin’in 13 ilçesine de ulaşabilirsiniz.'
  },
  {
    q: 'D400 veya Mersin-Adana otoyolunda yolda kaldım, ne yapmalıyım?',
    a: "Öncelikle aracı güvenli bir alana çekin, dörtlü flaşörleri yakın ve reflektörünüzü yerleştirin. Gerekliyse 112 Acil'i arayın. Ardından bizi arayıp konumunuzu ve araç durumunu paylaşın; size en yakın çekici yönlendirilir."
  },
  {
    q: 'Gece veya resmi tatilde çekici çağırabilir miyim?',
    a: 'Evet. Haftanın 7 günü, günün 24 saati telefon ve WhatsApp üzerinden bize ulaşabilirsiniz. Gece, hafta sonu ve resmi tatillerde de talebiniz karşılanır.'
  },
  {
    q: 'Şehirler arası araç taşıma nasıl planlanır?',
    a: 'Mersin çıkışlı şehirler arası nakil taleplerinde hedef il, mesafe, araç tipi ve teslim zamanı birlikte belirlenir. Uygun güzergâh ve fiyat bilgisi paylaşıldıktan sonra taşıma programı oluşturulur.'
  }
]

export const values = [
  {
    title: 'Hızlı Ulaşım',
    desc: "Mezitli'nin her noktasına ortalama 15-20 dakikada ulaşmayı hedefliyoruz."
  },
  {
    title: 'Güvenilir Taşıma',
    desc: 'Profesyonel ekipman ve doğru sabitleme ile hasarsız taşıma prensibi.'
  },
  {
    title: 'Şeffaf Fiyat',
    desc: 'Yola çıkmadan önce net fiyat bilgisi; sürpriz ek ücret yok.'
  },
  {
    title: '7/24 Destek',
    desc: 'Gece, hafta sonu ve tatil günleri dahil kesintisiz hizmet.'
  }
]

export const steps = [
  {
    title: 'Arayın veya Yazın',
    desc: '7/24 telefon hattımızdan veya WhatsApp üzerinden bize ulaşın.'
  },
  {
    title: 'Bilgiyi Paylaşın',
    desc: 'Aracınızın konumunu, tipini ve durumunu kısaca anlatın.'
  },
  {
    title: 'Çekici Yola Çıksın',
    desc: 'Konumunuza en yakın çekici yönlendirilir, tahmini varış süresi bildirilir.'
  },
  {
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
