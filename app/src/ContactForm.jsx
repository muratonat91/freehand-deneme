import { useState } from 'react';
import { IconCheck, IconInfo } from './components/SvgIllustrations.jsx';

const inputClass =
  'mt-1.5 w-full rounded-xl border border-[#d8c8b6] bg-[#fffefc] px-3.5 py-3 text-sm text-[#2b1810] placeholder-[#a68c78] outline-none transition-all focus:border-[#c26d42] focus:bg-white focus:ring-3 focus:ring-[#c26d42]/15 text-base sm:text-sm';

export default function ContactForm() {
  const [state, setState] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');

    try {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);

      // Bot protection honeypot
      if (data.website) {
        setState('sent');
        return;
      }

      const body = {
        project_code: import.meta.env.VITE_PROJECT_CODE,
        ...data
      };

      // Relative path 'api/lead' without leading slash as required by CLAUDE.md
      const r = await fetch('api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!r.ok) {
        throw new Error(String(r.status));
      }

      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <div className="p-6 sm:p-8 rounded-2xl bg-[#f0f6f0] border border-[#cce1cc] text-[#244b2a] animate-in fade-in duration-300">
        <div className="w-12 h-12 rounded-full bg-[#d6ebd6] text-[#2b6833] flex items-center justify-center mb-4">
          <IconCheck className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-xl font-bold text-[#1f4024]">
          Mesajınız Bize Ulaştı!
        </h3>
        <p className="mt-2 text-sm text-[#385e3e] leading-relaxed">
          Freehand Deneme form iletinizi başarıyla aldık. Kahve konseptimiz hakkında paylaştığınız düşünceleriniz ve ilginiz için teşekkür ederiz.
        </p>
        <button
          type="button"
          onClick={() => setState('idle')}
          className="mt-5 inline-flex items-center text-xs font-semibold text-[#25522c] hover:underline cursor-pointer"
        >
          ← Yeni bir mesaj göndermek için tıklayın
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4 text-left">
      {/* Honeypot field for bot protection */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px]"
      />

      {/* Name */}
      <div>
        <label className="block text-xs sm:text-sm font-semibold text-[#3e271d]">
          Adınız ve Soyadınız <span className="text-[#c26d42]">*</span>
        </label>
        <input
          name="name"
          required
          maxLength={120}
          autoComplete="name"
          placeholder="Örn: Ayşe Demir"
          className={inputClass}
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs sm:text-sm font-semibold text-[#3e271d]">
          E-posta Adresiniz <span className="text-[#c26d42]">*</span>
        </label>
        <input
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          placeholder="Örn: ayse@ornek.com"
          className={inputClass}
        />
      </div>

      {/* Subject */}
      <div>
        <label className="block text-xs sm:text-sm font-semibold text-[#3e271d]">
          İletişim Konusu
        </label>
        <select
          name="subject"
          defaultValue="Konsept Hakkında Görüş / Öneri"
          className={inputClass}
        >
          <option value="Konsept Hakkında Görüş / Öneri">Konsept Hakkında Görüş / Öneri</option>
          <option value="Kahve Çekirdekleri & Demleme">Kahve Çekirdekleri & Demleme</option>
          <option value="Menü & Reçeteler">Menü & Reçeteler</option>
          <option value="Topluluk & Atölye">Topluluk & Atölye</option>
          <option value="Genel Merhaba">Genel Merhaba</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs sm:text-sm font-semibold text-[#3e271d]">
          Mesajınız <span className="text-[#c26d42]">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={4}
          maxLength={4000}
          placeholder="Düşüncelerinizi, sorularınızı veya önerilerinizi buraya yazabilirsiniz..."
          className={inputClass}
        />
      </div>

      {/* Error Notice */}
      {state === 'error' && (
        <div className="p-3.5 rounded-xl bg-[#fdf2f2] border border-[#f5c6c6] text-[#8e2424] text-xs flex items-center gap-2">
          <IconInfo className="w-4 h-4 shrink-0 text-[#b32b2b]" />
          <span>Mesaj iletilemedi. Lütfen kısa bir süre sonra tekrar deneyiniz.</span>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={state === 'sending'}
        className="mt-2 w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#c26d42] text-white font-semibold text-sm sm:text-base shadow-xs hover:bg-[#b05c32] hover:shadow-md transition-all active:scale-98 disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
      >
        {state === 'sending' ? (
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Mesaj İletiliyor…
          </span>
        ) : (
          'Mesajı Gönder'
        )}
      </button>

      {/* Reassurance text */}
      <p className="text-[11px] text-[#8c6b55] leading-relaxed">
        Form iletiniz güvenli bir şekilde deneme paneline iletilir. Kişisel verileriniz gizli tutulur.
      </p>
    </form>
  );
}
