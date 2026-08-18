import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import CatalogSection from './sections/CatalogSection';
import BoxesSection from './sections/BoxesSection';
import PromoSection from './sections/PromoSection';
import BrandStorySection from './sections/BrandStorySection';
import ContactsSection from './sections/ContactsSection';
import Footer from './components/Footer';
import Admin from './pages/Admin';

const MainSite: React.FC = () => {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <CatalogSection />
        <BoxesSection />
        <PromoSection />
        <BrandStorySection />
        <ContactsSection />
      </main>
      <Footer />
    </>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<Admin />} />
        <Route path="*" element={<MainSite />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
