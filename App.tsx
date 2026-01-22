import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceInfo from './components/ServiceInfo';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import FrozenSection from './components/FrozenSection';
import Footer from './components/Footer';
import AIChat from './components/AIChat';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 selection:bg-red-100 selection:text-red-600">
      <Navbar />
      <main>
        <Hero />
        <ServiceInfo />
        <MenuSection />
        <AboutSection />
        <FrozenSection />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}

export default App;