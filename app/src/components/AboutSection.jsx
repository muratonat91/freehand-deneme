import { CafeInteriorIllustration, IconLeaf, IconBook, IconCroissant, IconPaw } from './SvgIllustrations.jsx';

export default function AboutSection() {
  return (
    <section id="mekan" className="py-16 md:py-24 bg-[#faf6f0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Handcrafted SVG Cafe Scene */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-3xl bg-[#f2e7db] p-4 sm:p-6 border border-[#e5d5c3] shadow-xs">
              <CafeInteriorIllustration />
              <div className="mt-4 px-2 text-center sm:text-left">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#8a6850]">
                  İç Mekân Konsepti
                </span>
                <p className="font-serif text-sm text-[#463124] mt-1 italic">
                  Geniş meşe masalar, kitaplık köşesi, plak çalar ve pencere önü koltukları.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Philosophy */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#eaddcb] text-[#6b3c22] mb-3">
              <IconBook className="w-3.5 h-3.5" />
              <span>Mekân & Felsefe</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2b1810] leading-tight">
              Günün telaşını dışarıda bırakan bir mahalle sığınağı.
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-[#574033] leading-relaxed">
              <p>
                Büyük caddelerin gürültüsünden iki sokak içeriye adım attığınızda; ahşap tezgahın sıcaklığı, taze öğütülmüş kahve çekirdeklerinin aroması ve pencereden süzülen sabah güneşi karşılar sizi.
              </p>
              <p>
                <strong className="text-[#2b1810] font-semibold">Freehand Deneme</strong>, ayaküstü hızlı tüketim dünyasına karşı "yavaş yaşam" (slow living) anlayışını benimser. Kahveyi aceleye getirmeden, çekirdeğin yetiştiği toprağa, rakıma ve çiftçinin emeğine duyduğumuz saygıyla demliyoruz.
              </p>
              <p>
                İster masanızda kitabınızı açıp sayfalarında kaybolun, ister dizüstü bilgisayarınızla sakin birkaç saat üretken zaman geçirin, ister yan masadaki komşunuzla taze bir fincanı paylaşın; burası mahallenin ortak oturma odasıdır.
              </p>
            </div>

            {/* 4 Core Values Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#fffdfa] border border-[#e8dccf] shadow-2xs">
                <div className="flex items-center gap-2.5 text-[#b05c32] mb-1.5">
                  <IconLeaf className="w-4 h-4 shrink-0" />
                  <h3 className="font-semibold text-sm text-[#2b1810]">Nitelikli & Adil Çekirdek</h3>
                </div>
                <p className="text-xs text-[#634b3d] leading-relaxed">
                  Sürdürülebilir tarım yapan çiftliklerden temin edilen çekirdekler, profiline sadık kalınarak küçük partilerde kavrulur.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#fffdfa] border border-[#e8dccf] shadow-2xs">
                <div className="flex items-center gap-2.5 text-[#b05c32] mb-1.5">
                  <IconBook className="w-4 h-4 shrink-0" />
                  <h3 className="font-semibold text-sm text-[#2b1810]">Dingin Çalışma & Okuma</h3>
                </div>
                <p className="text-xs text-[#634b3d] leading-relaxed">
                  Yüksek sesli müzikten uzak, rahat masa düzeni ve doğal gün ışığı alan sakin oturma köşeleri.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#fffdfa] border border-[#e8dccf] shadow-2xs">
                <div className="flex items-center gap-2.5 text-[#b05c32] mb-1.5">
                  <IconCroissant className="w-4 h-4 shrink-0" />
                  <h3 className="font-semibold text-sm text-[#2b1810]">Gerçek Malzemeli Fırın</h3>
                </div>
                <p className="text-xs text-[#634b3d] leading-relaxed">
                  Glikoz şurubu veya hazır karışım yerine ekşi mayalı hamurlar ve gerçek tereyağıyla günlük üretim.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#fffdfa] border border-[#e8dccf] shadow-2xs">
                <div className="flex items-center gap-2.5 text-[#b05c32] mb-1.5">
                  <IconPaw className="w-4 h-4 shrink-0" />
                  <h3 className="font-semibold text-sm text-[#2b1810]">Pati & Komşu Dostu</h3>
                </div>
                <p className="text-xs text-[#634b3d] leading-relaxed">
                  Kapıda taze su kabı, içeride patili dostlara açık kapı ve mahallenin samimi dayanışma ruhu.
                </p>
              </div>
            </div>

            {/* Truthful Note */}
            <div className="mt-6 text-xs text-[#8c6b55] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c26d42]" />
              <span>Freehand Deneme konsept çalışmasıdır; sahte müşteri yorumu veya uydurma iddia barındırmaz.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
