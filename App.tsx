import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceInfo from './components/ServiceInfo';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import AIChat from './components/AIChat';

function App() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar />
      <main>
        <Hero />
        <ServiceInfo />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}

export default App;