import { IconCoffeeBean } from './SvgIllustrations.jsx';

export default function Footer() {
  return (
    <footer className="bg-[#2a1a12] text-[#e8ded3] border-t border-[#442c20] pt-12 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#3e291d]">
          {/* Brand info */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#c26d42] text-white flex items-center justify-center">
                <IconCoffeeBean className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-serif text-xl font-bold tracking-tight text-white leading-tight">
                  Freehand Deneme
                </span>
                <span className="block text-xs uppercase tracking-wider text-[#b8957c] font-semibold">
                  Mahalle Kahvecisi
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#c4b19f] leading-relaxed max-w-sm">
              Taze çekilmiş nitelikli çekirdekler, el demlemeleri ve sakin sohbetler için kurgulanmış sıcak bir mahalle kahvecisi konsepti.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#382318] border border-[#4d3223] text-xs text-[#d6bda8]">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Deneme Tanıtım Sayfası • Fiyatlar Temsilîdir</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#f5ebd9] mb-4">
              Bölümler
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#bcaaa0]">
              <li>
                <a href="#karsilama" className="hover:text-white transition-colors">
                  Karşılama
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Menü (Örnek Fiyatlar)
                </a>
              </li>
              <li>
                <a href="#mekan" className="hover:text-white transition-colors">
                  Mekân Hakkında
                </a>
              </li>
              <li>
                <a href="#saatler" className="hover:text-white transition-colors">
                  Çalışma Saatleri
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-white transition-colors">
                  İletişim Formu
                </a>
              </li>
            </ul>
          </div>

          {/* Concept Information Notice */}
          <div className="md:col-span-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#f5ebd9] mb-4">
              Hakkında & Uyarı
            </h4>
            <p className="text-xs text-[#b8a699] leading-relaxed">
              Bu web sitesi, küçük bir mahalle kahvecisi için hazırlanan özgün bir tanıtım şablonudur. Sitede yer alan hiçbir ürün fiyatı bağlayıcı değildir; gerçek fiziksel adres, telefon veya müşteri yorumu içermez. Sayfadaki tüm görseller CSS ve SVG çizimlerle üretilmiştir.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9c8677]">
          <div>
            © {new Date().getFullYear()} Freehand Deneme. Tüm hakları saklıdır.
          </div>
          <div>
            <a
              href="#karsilama"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors py-1 px-2 rounded-lg bg-[#382318] hover:bg-[#4a2e20]"
            >
              <span>Sayfa Başına Dön</span>
              <span>↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
