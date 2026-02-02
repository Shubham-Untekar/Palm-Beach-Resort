import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Accommodation from './components/Accommodation';
import Weddings from './components/Weddings';
import Dining from './components/Dining';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Location from './components/Location';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="bg-background min-h-screen font-sans text-primary selection:bg-highlight selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Accommodation />
      <Weddings />
      <Dining />
      <Experience />
      <Gallery />
      <Location />
      <CTA />
      <Footer />
    </div>
  );
};

export default App;
