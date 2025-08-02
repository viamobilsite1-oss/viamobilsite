import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import DriverBenefits from './components/DriverBenefits';
import VehicleAcceptance from './components/VehicleAcceptance';
import Sysbank from './components/Sysbank';
import DownloadApp from './components/DownloadApp';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <Hero />
      <Solutions />
      <DriverBenefits />
      <VehicleAcceptance />
      <Sysbank />
      <DownloadApp />
      <WhyChoose />
      <Testimonials />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;