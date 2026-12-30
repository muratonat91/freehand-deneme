import { useState } from 'react';
import { IconCoffeeBean, IconDrip, IconCroissant, IconInfo } from './SvgIllustrations.jsx';

const MENU_DATA = [
  // Kahveler & Espresso
  {
    id: 'k1',
    category: 'kahveler',
    categoryLabel: 'Kahveler & Sütlü',
    name: 'Espresso (Tek / Çift)',
    price: '₺75 / ₺95',
    sampleNote: 'Örnek Fiyat',
    desc: 'Koyu çikolata, badem ve kavrulmuş fındık notalarına sahip özel harmanımız. Yoğun gövde, parlak krema.',
    badge: 'Klasik',
    details: '9 Bar basınçla 27 saniyede çekilir.'
  },
  {
    id: 'k2',
    category: 'kahveler',
    categoryLabel: 'Kahveler & Sütlü',
    name: 'Cortado',
    price: '₺95',
    sampleNote: 'Örnek Fiyat',
    desc: 'Eşit oranda çift shot espresso ve buharla ipeksi kadife kıvamına getirilmiş ılık taze süt.',
    badge: 'Dengeli',
    details: 'Kahve tadını net hissettiren İspanyol klasiği.'
  },
  {
    id: 'k3',
    category: 'kahveler',
    categoryLabel: 'Kahveler & Sütlü',
    name: 'Flat White',
    price: '₺110',
    sampleNote: 'Örnek Fiyat',
    desc: 'Çift ristretto özü üzerine dökülen ultra ince mikro köpükle zenginleştirilmiş pürüzsüz doku.',
    badge: 'Favori',
    details: 'Avustralya usulü yoğun kahve lezzeti.'
  },
  {
    id: 'k4',
    category: 'kahveler',
    categoryLabel: 'Kahveler & Sütlü',
    name: 'Mahalle Cappuccino',
    price: '₺105',
    sampleNote: 'Örnek Fiyat',
    desc: 'Geleneksel havadar ve kalın süt köpüğü, dengeli espresso derinliği. İsteğe bağlı organik tarçın serpintisi.',
    badge: 'Klasik',
    details: 'Sıcak ve yumuşak içim.'
  },
  {
    id: 'k5',
    category: 'kahveler',
    categoryLabel: 'Kahveler & Sütlü',
    name: 'Yulaf Sütlü Latte',
    price: '₺120',
    sampleNote: 'Örnek Fiyat',
    desc: 'Şekersiz, katkısız yulaf sütü ve hafif kavrum espresso buluşması. Hafif fındıksı ve doğal tatlılık.',
    badge: 'Bitkisel Süt',
    details: 'Laktozsuz ve vegan uyumlu alternatif.'
  },
  {
    id: 'k6',
    category: 'kahveler',
    categoryLabel: 'Kahveler & Sütlü',
    name: 'Buzlu Americano / Iced Espresso',
    price: '₺95',
    sampleNote: 'Örnek Fiyat',
    desc: 'Buz kristalleri üzerine dökülen çift shot espresso ve filtrelenmiş soğuk su. Berrak ve ferahlatıcı bitiş.',
    badge: 'Soğuk Seçenek',
    details: 'Sıcak havaların en yalın eşlikçisi.'
  },

  // Manuel Demlemeler
  {
    id: 'd1',
    category: 'demlemeler',
    categoryLabel: 'Manuel Demleme',
    name: 'V60 • Etiyopya Yirgacheffe (Tek Köken)',
    price: '₺125',
    sampleNote: 'Örnek Fiyat',
    desc: 'Yıkanmış istasyon çekirdeği. Yasemin çiçeği, bergamot ve kurutulmuş şeftali notalarıyla yüksek parlak asidite.',
    badge: 'Çiçeksi & Parlak',
    details: '92°C suyla 3 dakika 10 saniye demleme.'
  },
  {
    id: 'd2',
    category: 'demlemeler',
    categoryLabel: 'Manuel Demleme',
    name: 'V60 • Kolombiya Huila (Tek Köken)',
    price: '₺125',
    sampleNote: 'Örnek Fiyat',
    desc: 'Doğal fermentasyon çekirdek. Esmer şeker, kırmızı elma, sütlü çikolata tonları ve dolgun kremamsı gövde.',
    badge: 'Meyvemsi & Tatlı',
    details: 'Kendi profilli haftalık taze kavrumumuz.'
  },
  {
    id: 'd3',
    category: 'demlemeler',
    categoryLabel: 'Manuel Demleme',
    name: 'Chemex Demleme (Paylaşımlı - 2 Kişilik)',
    price: '₺210',
    sampleNote: 'Örnek Fiyat',
    desc: 'Özel kalın Chemex filtresi sayesinde tortudan tamamen arınmış, olağanüstü berrak ve yumuşak içim sunumu.',
    badge: '2 Kişilik Sürahi',
    details: 'Birlikte kahve sohbetleri için ideal.'
  },
  {
    id: 'd4',
    category: 'demlemeler',
    categoryLabel: 'Manuel Demleme',
    name: 'Aeropress Zanaat Demleme',
    price: '₺115',
    sampleNote: 'Örnek Fiyat',
    desc: 'Hava basınçlı ters demleme yöntemiyle yoğun aromalar, yüksek gövde ve düşük acılık dengesi.',
    badge: 'Yoğun Gövde',
    details: 'Özel öğütüm boyutuyla hazırlanan reçete.'
  },
  {
    id: 'd5',
    category: 'demlemeler',
    categoryLabel: 'Manuel Demleme',
    name: '16 Saat Yavaş Soğuk Demleme (Cold Brew)',
    price: '₺120',
    sampleNote: 'Örnek Fiyat',
    desc: 'Buzlu arıtılmış suyla 16 saat boyunca damla damla demlenen, asiditesi çok düşük, bitter kakao bitişli soğuk kahve.',
    badge: 'Dinlenmiş',
    details: 'Günlük sınırlı parti üretimi.'
  },

  // Fırından Tatlılar & Eşlikçiler
  {
    id: 't1',
    category: 'tatlilar',
    categoryLabel: 'Fırından Tatlılar',
    name: 'Tereyağlı Ekşi Mayalı Kruvasan',
    price: '₺95',
    sampleNote: 'Örnek Fiyat',
    desc: 'Gerçek tereyağıyla 72 saat süren soğuk fermantasyon. Dışı çıtır çıtır pul döken, içi gözenekli ve hafif ılık servis.',
    badge: 'Her Sabah Taze',
    details: 'Sabah 09:00 ve 14:30 fırın çıkışı.'
  },
  {
    id: 't2',
    category: 'tatlilar',
    categoryLabel: 'Fırından Tatlılar',
    name: 'Cevizli Muzlu Ekmek (Banana Bread)',
    price: '₺105',
    sampleNote: 'Örnek Fiyat',
    desc: 'İyice olgunlaşmış muzlar, tarçın esintisi ve iri kıyılmış kavrulmuş cevizler. Isıtılarak tereyağı dokunuşuyla sunulur.',
    badge: 'Ev Yapımı',
    details: 'İlave rafine şeker oranı minimum tutulmuştur.'
  },
  {
    id: 't3',
    category: 'tatlilar',
    categoryLabel: 'Fırından Tatlılar',
    name: 'Limonlu & Mavi Haşhaşlı Sünger Kek',
    price: '₺85',
    sampleNote: 'Örnek Fiyat',
    desc: 'Taze sıkılmış limon suyu, limon kabuğu rendesi ve çıtır mavi haşhaş tohumları. Kahvenin yanına tazeleyici hafiflik.',
    badge: 'Hafif & Ferah',
    details: 'Filtre kahvelerle kusursuz uyum sağlar.'
  },
  {
    id: 't4',
    category: 'tatlilar',
    categoryLabel: 'Fırından Tatlılar',
    name: 'Deniz Tuzlu Çifte Çikolatalı Cookie',
    price: '₺80',
    sampleNote: 'Örnek Fiyat',
    desc: '%70 kakao Belçika çikolatası parçaları, yumuşak fudge kıvamlı iç doku ve yüzeyde iri deniz tuzu kristalleri.',
    badge: 'Popüler',
    details: 'Sipariş anında fırında hafifçe ısıtılır.'
  },
  {
    id: 't5',
    category: 'tatlilar',
    categoryLabel: 'Fırından Tatlılar',
    name: 'Glütensiz Bademli & Havuçlu Dilim',
    price: '₺115',
    sampleNote: 'Örnek Fiyat',
    desc: 'Badem unu, taze rendelenmiş havuç, organik zencefil ve hafif mascarpone peynirli kreması ile glütensiz alternatif.',
    badge: 'Glütensiz',
    details: 'Alternatif beslenme tercihleri için hazırlandı.'
  }
];

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredItems = activeTab === 'all'
    ? MENU_DATA
    : MENU_DATA.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-16 md:py-24 bg-[#f5ede3]/60 border-y border-[#ebe0d2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#eaddcb] text-[#6b3c22] mb-3">
            <IconCoffeeBean className="w-3.5 h-3.5" />
            <span>Mahalle Lezzetleri</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2b1810]">
            Kahveler, Demlemeler & Fırın
          </h2>
          <p className="mt-4 text-[#5e483a] text-sm sm:text-base leading-relaxed">
            Her sabah kalibre edilen espresso değirmenimiz, tek kökenli taze çekirdeklerimiz ve mutfağımızdan çıkan el yapımı tatlılar.
          </p>
        </div>

        {/* Prominent Sample Price Notice Box */}
        <div className="mt-8 max-w-3xl mx-auto p-4 rounded-2xl bg-[#fffaf5] border border-[#e5d4c3] text-[#6e4e3b] shadow-2xs flex items-start sm:items-center gap-3">
          <div className="p-2 rounded-xl bg-[#f5e6d6] text-[#b05c32] shrink-0 mt-0.5 sm:mt-0">
            <IconInfo className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm leading-relaxed">
            <strong className="font-semibold text-[#2b1810]">Örnek Fiyatlandırma Bildirimi:</strong> Bu sayfa bir mahalle kahvecisi tanıtım taslağıdır. Aşağıda belirtilen tüm fiyatlar (₺) ve ürün detayları menü yapısını örneklemek için hazırlanmış olup temsilîdir.
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#c26d42] text-white shadow-xs'
                : 'bg-[#faf6f0] text-[#5c4436] hover:bg-[#ede1d3] border border-[#e2d5c5]'
            }`}
          >
            Tüm Menü ({MENU_DATA.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('kahveler')}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'kahveler'
                ? 'bg-[#c26d42] text-white shadow-xs'
                : 'bg-[#faf6f0] text-[#5c4436] hover:bg-[#ede1d3] border border-[#e2d5c5]'
            }`}
          >
            <IconCoffeeBean className="w-4 h-4" />
            <span>Espresso & Sütlü (6)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('demlemeler')}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'demlemeler'
                ? 'bg-[#c26d42] text-white shadow-xs'
                : 'bg-[#faf6f0] text-[#5c4436] hover:bg-[#ede1d3] border border-[#e2d5c5]'
            }`}
          >
            <IconDrip className="w-4 h-4" />
            <span>Manuel Demlemeler (5)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tatlilar')}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'tatlilar'
                ? 'bg-[#c26d42] text-white shadow-xs'
                : 'bg-[#faf6f0] text-[#5c4436] hover:bg-[#ede1d3] border border-[#e2d5c5]'
            }`}
          >
            <IconCroissant className="w-4 h-4" />
            <span>Fırından Tatlılar (5)</span>
          </button>
        </div>

        {/* Menu Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-[#fffdfb] border border-[#e9ded0] shadow-2xs hover:shadow-xs transition-shadow duration-200"
            >
              <div>
                {/* Header row: badge + category label */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold text-[#8c6b55] uppercase tracking-wider">
                    {item.categoryLabel}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#f5ebe1] text-[#7a482b] border border-[#ecd9c7]">
                    {item.badge}
                  </span>
                </div>

                {/* Name & Sample Price */}
                <div className="flex items-baseline justify-between gap-3 border-b border-[#f2e7db] pb-3 mb-3">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2b1810] leading-snug">
                    {item.name}
                  </h3>
                  <div className="text-right shrink-0">
                    <span className="font-serif font-bold text-base sm:text-lg text-[#b05c32]">
                      {item.price}
                    </span>
                    <span className="block text-[10px] uppercase tracking-wider text-[#9c7d69] font-medium">
                      {item.sampleNote}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#5d4637] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Detail footer pill */}
              <div className="mt-4 pt-3 border-t border-[#f4eae0] flex items-center justify-between text-xs text-[#8c6d57]">
                <span className="italic">{item.details}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Extra Preferences / Customization Card */}
        <div className="mt-12 bg-gradient-to-r from-[#faeee1] via-[#f7ebd9] to-[#f4e7d5] rounded-2xl p-6 sm:p-8 border border-[#e5d5c3] shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-[#fffdfa] text-[#b05c32] shadow-2xs shrink-0">
                <IconCoffeeBean className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[#2b1810]">Kafeinsiz (Decaf) Seçeneği</h4>
                <p className="mt-1 text-xs text-[#634b3d] leading-relaxed">
                  Kimyasal kullanılmadan, su filtrasyonu yöntemiyle kafeinsizleştirilmiş çekirdekler tüm kahvelerimizde mevcuttur.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-[#fffdfa] text-[#b05c32] shadow-2xs shrink-0">
                <IconDrip className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[#2b1810]">Bitkisel Süt Alternatifleri</h4>
                <p className="mt-1 text-xs text-[#634b3d] leading-relaxed">
                  Yulaf sütü ve badem sütü tercihi için örnek +₺15 fark uygulanır. Kremsi ve mikro köpüklü hazırlanır.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-[#fffdfa] text-[#b05c32] shadow-2xs shrink-0">
                <IconCroissant className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-[#2b1810]">Taze Günlük Üretim</h4>
                <p className="mt-1 text-xs text-[#634b3d] leading-relaxed">
                  Fırın ürünlerimizde dondurulmuş veya yapay katkılı hamur kullanılmaz. Günlük sınırlı porsiyonlar pişirilir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
