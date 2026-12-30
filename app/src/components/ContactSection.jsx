import ContactForm from '../ContactForm.jsx';
import { IconCoffeeBean, IconInfo } from './SvgIllustrations.jsx';

export default function ContactSection() {
  return (
    <section id="iletisim" className="py-16 md:py-24 bg-[#faf6f0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#eaddcb] text-[#6b3c22] mb-3">
            <IconCoffeeBean className="w-3.5 h-3.5" />
            <span>İletişim & Geri Bildirim</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2b1810]">
            Bir Merhaba Deyin
          </h2>
          <p className="mt-4 text-[#5e483a] text-sm sm:text-base leading-relaxed">
            Mahalle kahvecisi konseptimiz, menü önerileriniz veya kahve çekirdeklerimiz hakkında düşüncelerinizi dinlemekten mutluluk duyarız.
          </p>
        </div>

        {/* Form and Concept Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Concept details & transparent notes */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="p-6 rounded-2xl bg-[#f2e7db] border border-[#e5d5c3] shadow-2xs">
              <h3 className="font-serif text-xl font-bold text-[#2b1810]">
                Mahalle Kahvecisi Notları
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#5d4638] leading-relaxed">
                Freehand Deneme; sakin, samimi ve nitelikli kahve odağında kurgulanmış bir tanıtım çalışmasıdır.
              </p>

              <div className="mt-6 space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-lg leading-none mt-0.5">📍</span>
                  <div>
                    <strong className="block font-semibold text-[#2b1810]">Adres Uydurulmamıştır</strong>
                    <span className="text-[#695040] text-xs">
                      Bu bir deneme sayfasıdır. Temsilî veya sahte sokak adresi yazılmamıştır; hayali bir mahalle köşesi temsilidir.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-lg leading-none mt-0.5">📞</span>
                  <div>
                    <strong className="block font-semibold text-[#2b1810]">Telefon Numarası Eklenmemiştir</strong>
                    <span className="text-[#695040] text-xs">
                      Gerçekliği olmayan rastgele bir telefon hattı uydurmak yerine, doğrudan aşağıdaki iletişim formu kullanıma sunulmuştur.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-lg leading-none mt-0.5">☕</span>
                  <div>
                    <strong className="block font-semibold text-[#2b1810]">Örnek Menü Fiyatları</strong>
                    <span className="text-[#695040] text-xs">
                      Sayfadaki kahve ve tatlı fiyatları yalnızca menü arayüz tasarımını canlandırmak amaçlı sembolik değerlerdir.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-lg leading-none mt-0.5">🛡️</span>
                  <div>
                    <strong className="block font-semibold text-[#2b1810]">Dürüst & Şeffaf İçerik</strong>
                    <span className="text-[#695040] text-xs">
                      Sayfamızda sahte müşteri yorumları, uydurma ödüller veya manipülatif sayaçlar bulunmaz.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick response note */}
            <div className="p-4 rounded-xl bg-[#fffdfa] border border-[#e8dccf] text-xs text-[#705645] flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#faefe3] text-[#b05c32] shrink-0">
                <IconInfo className="w-4 h-4" />
              </div>
              <span>
                Formu doldurduğunuzda mesajınız JSON formatında fabrika deneme paneline güvenle iletilir.
              </span>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#fffdfb] border border-[#e8ddcf] shadow-xs">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2b1810] mb-2">
                Mesajınızı İletin
              </h3>
              <p className="text-xs sm:text-sm text-[#664e3e] mb-6">
                Aşağıdaki alanları doldurarak bize kolayca ulaşabilirsiniz.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
