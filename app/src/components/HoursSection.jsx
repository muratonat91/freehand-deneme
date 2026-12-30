import { useState, useEffect } from 'react';
import { IconClock, IconInfo, IconCoffeeBean, IconBook, IconCroissant } from './SvgIllustrations.jsx';

export default function HoursSection() {
  const [currentStatus, setCurrentStatus] = useState({
    isOpen: false,
    text: 'Hesaplanıyor...',
    dayName: ''
  });

  useEffect(() => {
    try {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 1 is Monday ... 6 is Saturday
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTime = hour + minute / 60;

      const dayNames = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
      const todayName = dayNames[day];

      let openTime = 8.5;  // 08:30
      let closeTime = 20.0; // 20:00

      if (day === 6) { // Saturday
        openTime = 9.0;
        closeTime = 21.0;
      } else if (day === 0) { // Sunday
        openTime = 10.0;
        closeTime = 19.5;
      }

      const isOpen = currentTime >= openTime && currentTime < closeTime;
      let text = '';

      if (isOpen) {
        const closeHourStr = day === 0 ? '19:30' : day === 6 ? '21:00' : '20:00';
        text = `Bugün (${todayName}) açık • Kapanış saati: ${closeHourStr}`;
      } else {
        const openHourStr = day === 0 ? '10:00' : day === 6 ? '09:00' : '08:30';
        text = `Şu an kapalı • Bugün (${todayName}) çalışma saatleri: ${openHourStr} başlangıç`;
      }

      setCurrentStatus({ isOpen, text, dayName: todayName });
    } catch {
      setCurrentStatus({
        isOpen: true,
        text: 'Hafta içi 08:30 - 20:00 • Hafta sonu 09:00 - 21:00',
        dayName: 'Bugün'
      });
    }
  }, []);

  return (
    <section id="saatler" className="py-16 md:py-24 bg-[#f5ede3]/70 border-t border-[#ebe0d2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#eaddcb] text-[#6b3c22] mb-3">
            <IconClock className="w-3.5 h-3.5" />
            <span>Mahallenin Ritmi</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2b1810]">
            Çalışma Saatleri & Rutinler
          </h2>
          <p className="mt-4 text-[#5e483a] text-sm sm:text-base leading-relaxed">
            Sabahın ilk ışıklarından akşamın dingin vaktine kadar kahvenizin hazır olduğu saatler.
          </p>

          {/* Dynamic Open/Closed Status Badge */}
          <div className="mt-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#fffdfa] border border-[#e5d5c3] shadow-2xs">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                currentStatus.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-amber-600'
              }`}
            />
            <span className="text-[#3c291d] font-semibold">
              {currentStatus.text}
            </span>
          </div>
        </div>

        {/* Schedule Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Hafta İçi */}
          <div className="p-6 rounded-2xl bg-[#fffdfb] border border-[#e8ddcf] shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#8c6b55] uppercase tracking-wider mb-2">
                <span>Pazartesi – Cuma</span>
                <span className="px-2 py-0.5 rounded-full bg-[#f2e7db] text-[#704229]">Hafta İçi</span>
              </div>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#2b1810] my-2">
                08:30 – 20:00
              </div>
              <p className="text-xs sm:text-sm text-[#614b3d] leading-relaxed mt-3">
                Sabah ilk espresso kalibrasyonu ve filtre demlemeleriyle güne başlarız. Öğlene kadar sessiz çalışma ortamı hâkimdir.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#f2e7db] text-xs text-[#8c6b55] flex items-center gap-2">
              <IconCoffeeBean className="w-3.5 h-3.5 text-[#c26d42]" />
              <span>İlk demleme 08:30</span>
            </div>
          </div>

          {/* Card 2: Cumartesi */}
          <div className="p-6 rounded-2xl bg-[#fffdfb] border-2 border-[#d9ba9b] shadow-xs flex flex-col justify-between relative">
            <div className="absolute -top-3 right-6 bg-[#c26d42] text-white text-[11px] font-bold px-3 py-0.5 rounded-full shadow-2xs">
              Hafta Sonu Canlılığı
            </div>
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#8c6b55] uppercase tracking-wider mb-2">
                <span>Cumartesi</span>
                <span className="px-2 py-0.5 rounded-full bg-[#faefe3] text-[#b05c32]">En Yoğun Gün</span>
              </div>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#2b1810] my-2">
                09:00 – 21:00
              </div>
              <p className="text-xs sm:text-sm text-[#614b3d] leading-relaxed mt-3">
                Ekşi mayalı kruvasan kokuları, el demlemeleri ve sokaktan geçen komşularla uzayan kahve sohbetleri.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#f2e7db] text-xs text-[#8c6b55] flex items-center gap-2">
              <IconCroissant className="w-3.5 h-3.5 text-[#c26d42]" />
              <span>Sıcak fırın tepsisi 09:00</span>
            </div>
          </div>

          {/* Card 3: Pazar */}
          <div className="p-6 rounded-2xl bg-[#fffdfb] border border-[#e8ddcf] shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#8c6b55] uppercase tracking-wider mb-2">
                <span>Pazar</span>
                <span className="px-2 py-0.5 rounded-full bg-[#f2e7db] text-[#704229]">Dingin Gün</span>
              </div>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#2b1810] my-2">
                10:00 – 19:30
              </div>
              <p className="text-xs sm:text-sm text-[#614b3d] leading-relaxed mt-3">
                Acelesi olmayan yavaş bir pazar sabahı, Chemex paylaşımlı sürahi demlemeleri ve kitap okuma vakitleri.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#f2e7db] text-xs text-[#8c6b55] flex items-center gap-2">
              <IconBook className="w-3.5 h-3.5 text-[#c26d42]" />
              <span>Sakin kitap okuma saatleri</span>
            </div>
          </div>
        </div>

        {/* Neighborhood Tips / Routines Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#faeee0] border border-[#e8d7c4] flex items-center gap-3">
            <span className="text-2xl">🥐</span>
            <div>
              <div className="font-semibold text-xs sm:text-sm text-[#2b1810]">Taze Kruvasan Saatleri</div>
              <div className="text-xs text-[#6e4e3b]">Sabah 09:00 ve öğleden sonra 14:30 fırın çıkışı</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#faeee0] border border-[#e8d7c4] flex items-center gap-3">
            <span className="text-2xl">💻</span>
            <div>
              <div className="font-semibold text-xs sm:text-sm text-[#2b1810]">Sessiz Çalışma Aralığı</div>
              <div className="text-xs text-[#6e4e3b]">Hafta içi 09:30 – 12:30 (Dingin odaklanma)</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#faeee0] border border-[#e8d7c4] flex items-center gap-3">
            <span className="text-2xl">☕</span>
            <div>
              <div className="font-semibold text-xs sm:text-sm text-[#2b1810]">Manuel Demleme Sohbeti</div>
              <div className="text-xs text-[#6e4e3b]">Barista ile çekirdek orijinleri üzerine sohbet</div>
            </div>
          </div>
        </div>

        {/* Address & Phone Disclaimer Notice (Required by prompt) */}
        <div className="mt-10 p-5 rounded-2xl bg-[#fffaf5] border border-[#e5d4c3] text-[#6b4c37] flex items-start gap-3 max-w-3xl mx-auto shadow-2xs">
          <div className="p-2 rounded-xl bg-[#f5e6d6] text-[#b05c32] shrink-0 mt-0.5">
            <IconInfo className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm leading-relaxed">
            <strong className="font-semibold text-[#2b1810]">Konsept & İletişim Bilgisi:</strong> Bu sayfa bir deneme sitesidir. Gerçek bir dükkân adresi veya sabit telefon numarası uydurulmamıştır. Bizimle iletişime geçmek veya geri bildirim bırakmak için lütfen aşağıdaki iletişim formunu kullanınız.
          </div>
        </div>
      </div>
    </section>
  );
}
