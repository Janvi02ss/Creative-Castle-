import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CollaborateSection } from './components/CollaborateSection';
import { CommunitySection } from './components/CommunitySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WorkSection } from './components/WorkSection';

export function App() {
  const [contactSubject, setContactSubject] = useState('');

  const handleNavigateContact = useCallback((presetSubject?: string) => {
    if (presetSubject) {
      setContactSubject(presetSubject);
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF9F2] text-[#29252B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#29252B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFF9F2]"
      >
        Skip to main content
      </a>

      <Navbar onNavigateContact={handleNavigateContact} />

      <main id="main-content">
        <HeroSection onNavigateContact={handleNavigateContact} />
        <AboutSection />
        <ServicesSection
          onSelectService={(serviceName) =>
            handleNavigateContact(`${serviceName} Inquiry — Creative Castle`)
          }
        />
        <WorkSection />
        <CommunitySection />
        <CollaborateSection onSelectCollaboration={handleNavigateContact} />
        <ContactSection presetSubject={contactSubject} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
