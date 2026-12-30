import { useState, useEffect } from 'react';
import { IconCoffeeBean } from './SvgIllustrations.jsx';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <>
      {/* Top concept disclaimer pill */}
      <div className="bg-[#3e271d] text-[#faedcd] text-xs font-medium px-4 py-2 text-center border-b border-[#5c3826]">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span>Freehand Deneme • Mahalle Kahvecisi Konsept Sayfası (Tüm fiyatlar ve içerikler örnektir)</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#faf6f0]/95 backdrop-blur-md shadow-xs border-b border-[#e6dcce]'
            : 'bg-[#faf6f0] border-b border-[#ebe1d5]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#karsilama"
            className="group flex items-center gap-3 select-none text-left"
            onClick={closeMenu}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#c26d42] text-white flex items-center justify-center shadow-xs group-hover:bg-[#b05c32] transition-colors">
              <IconCoffeeBean className="w-6 h-6 transform group-hover:rotate-12 transition-transform" />
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-tight text-[#2b1810] leading-tight">
                Freehand Deneme
              </span>
              <span className="block text-xs uppercase tracking-wider text-[#8c6b55] font-semibold">
                Mahalle Kahvecisi
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4a3528]">
            <a
              href="#karsilama"
              className="hover:text-[#c26d42] transition-colors py-1"
            >
              Karşılama
            </a>
            <a
              href="#menu"
              className="hover:text-[#c26d42] transition-colors py-1"
            >
              Menü
            </a>
            <a
              href="#mekan"
              className="hover:text-[#c26d42] transition-colors py-1"
            >
              Mekânımız
            </a>
            <a
              href="#saatler"
              className="hover:text-[#c26d42] transition-colors py-1"
            >
              Çalışma Saatleri
            </a>
            <a
              href="#iletisim"
              className="hover:text-[#c26d42] transition-colors py-1"
            >
              İletişim
            </a>
          </nav>

          {/* Desktop CTA & Status */}
          <div className="hidden md:flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#e8efe8] text-[#2e5936] border border-[#cbdccb]">
              <span className="w-2 h-2 rounded-full bg-[#3d7a48]" />
              Mahallenin Köşesi
            </span>
            <a
              href="#iletisim"
              className="inline-flex items-center justify-center rounded-xl bg-[#c26d42] px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-[#a9572e] transition-colors active:scale-98"
            >
              Bize Yazın
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl border border-[#ded3c3] bg-[#f4ebe1] text-[#3e271d] hover:bg-[#eadece] transition-colors focus:outline-none"
            aria-label="Menüyü aç veya kapat"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#e2d5c5] bg-[#faf6f0] px-4 pt-3 pb-6 shadow-lg animate-in fade-in duration-200">
            <nav className="flex flex-col gap-2 font-medium text-[#3e271d]">
              <a
                href="#karsilama"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-lg hover:bg-[#efe4d6] transition-colors text-base"
              >
                Karşılama
              </a>
              <a
                href="#menu"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-lg hover:bg-[#efe4d6] transition-colors text-base"
              >
                Menü (Örnek Fiyatlar)
              </a>
              <a
                href="#mekan"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-lg hover:bg-[#efe4d6] transition-colors text-base"
              >
                Mekânımız
              </a>
              <a
                href="#saatler"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-lg hover:bg-[#efe4d6] transition-colors text-base"
              >
                Çalışma Saatleri
              </a>
              <a
                href="#iletisim"
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-lg hover:bg-[#efe4d6] transition-colors text-base"
              >
                İletişim Formu
              </a>
            </nav>

            <div className="mt-4 pt-4 border-t border-[#ebdccb] flex flex-col gap-3">
              <div className="text-xs text-[#7d6555] px-1">
                ☕ Deneme konsept sayfasıdır. Gerçek adres/telefon içermez.
              </div>
              <a
                href="#iletisim"
                onClick={closeMenu}
                className="text-center w-full rounded-xl bg-[#c26d42] px-4 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#b05c32] transition-colors"
              >
                Mesaj Bırakın
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
