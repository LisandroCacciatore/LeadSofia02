import React from 'react';
import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Services from '../sections/Services.jsx';
import Portfolio from '../sections/Portfolio.jsx';
import Plans from '../sections/Plans.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import FAQ from '../sections/FAQ.jsx';
import Contact from '../sections/Contact.jsx';
import Footer from '../components/Footer.jsx';
import Navbar from '../components/Navbar.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export default function Landing() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Plans />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
