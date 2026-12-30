import { CoffeeCupHeroIllustration, IconCoffeeBean, IconDrip, IconCroissant, IconPaw } from './SvgIllustrations.jsx';

export default function Hero() {
  return (
    <section id="karsilama" className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      {/* Background soft ambient warm circles */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial from-[#fae6cf]/40 via-transparent to-transparent pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Text & Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Pill tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#f1e5d5] text-[#6b3c22] border border-[#e4d2be] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#c26d42]" />
              <span>Mahallenin Dingin Köşesi • Taze Kavrum Çekirdekler</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#2b1810] leading-[1.18] text-balance">
              Taze çekilmiş çekirdek kokusu, sakin bir köşe ve mahallenin dingin ritmi.
            </h1>

            {/* Description */}
            <p className="mt-5 sm:mt-6 text-base sm:text-lg text-[#5a4335] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Freehand Deneme; hızlı tüketime ve ayaküstü telaşa samimi bir mola vermek isteyenler için tasarlandı. Nitelikli kahve çekirdekleri, zanaatkâr el demlemeleri ve fırından yeni çıkan eşlikçilerle mahallenin ortak yaşam alanı.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href="#menu"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#c26d42] text-white font-semibold text-sm sm:text-base shadow-sm hover:bg-[#b05c32] hover:shadow-md transition-all active:scale-98"
              >
                Menüyü Keşfedin (Örnek Fiyatlar)
              </a>
              <a
                href="#saatler"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#f2e7da] text-[#3e271d] font-semibold text-sm sm:text-base border border-[#ded0bf] hover:bg-[#ebdccf] transition-all"
              >
                Çalışma Saatleri & Mekân
              </a>
            </div>

            {/* Concept Note Disclaimer */}
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f7efe6] border border-[#e8dbc9] text-xs text-[#7d604e] text-left">
              <span className="text-[#c26d42] font-bold text-sm">ℹ</span>
              <span>Bu bir konsept deneme sitesidir. Fiyatlar temsilîdir; gerçek telefon veya adres bilgisi içermez.</span>
            </div>

            {/* Quick Highlight Badges */}
            <div className="mt-10 pt-8 border-t border-[#ebdccb] grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#efe3d3] text-[#6b3c22] shrink-0">
                  <IconCoffeeBean className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-[#4a3427] leading-tight">
                  Nitelikli Arabica
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#efe3d3] text-[#6b3c22] shrink-0">
                  <IconDrip className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-[#4a3427] leading-tight">
                  Hassas Manuel Demleme
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#efe3d3] text-[#6b3c22] shrink-0">
                  <IconCroissant className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-[#4a3427] leading-tight">
                  Günlük Taze Fırın
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#efe3d3] text-[#6b3c22] shrink-0">
                  <IconPaw className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-[#4a3427] leading-tight">
                  Pati & Komşu Dostu
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Handcrafted SVG Coffee Illustration */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md bg-gradient-to-b from-[#faf5ee] to-[#f4ebe0] rounded-3xl p-6 sm:p-8 border border-[#ebe0d2] shadow-sm">
              {/* Badge on illustration card */}
              <div className="absolute top-4 right-4 bg-[#fffdfa] border border-[#e4d6c4] px-3 py-1 rounded-full text-[11px] font-semibold text-[#6e4e3a] shadow-xs">
                ☕ Günlük Taze Kavrum
              </div>

              <CoffeeCupHeroIllustration />

              <div className="mt-2 text-center">
                <p className="font-serif italic text-sm text-[#664b38]">
                  "İyi bir kahve; iyi su, doğru öğütüm ve mahallenin huzurlu sessizliğiyle demlenir."
                </p>
                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-[#8c6b55]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c26d42]" />
                  <span>Kendi reçetelerimizle hazırlanan özel harmanlar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
