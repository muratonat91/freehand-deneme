import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import MenuSection from './components/MenuSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import HoursSection from './components/HoursSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[#faf6f0] text-[#2b1810] selection:bg-[#c26d42]/20 selection:text-[#2b1810] flex flex-col font-sans">
      {/* Header & Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Karşılama */}
        <Hero />

        {/* 2. Menü (Kahveler, Demlemeler, Tatlılar; örnek fiyatlarla) */}
        <MenuSection />

        {/* 3. Mekân hakkında kısa bir yazı */}
        <AboutSection />

        {/* 4. Çalışma saatleri */}
        <HoursSection />

        {/* 5. İletişim formu */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
