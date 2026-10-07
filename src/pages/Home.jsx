import React from 'react';
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import FeaturedApp from '../components/Featured/FeaturedApp';
import AppShowcase from '../components/AppShowcase/AppShowcase';
import WhyOurApps from '../components/WhyOurApps/WhyOurApps';
import About from '../components/About/About';
import TechStack from '../components/TechStack/TechStack';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';

export default function Home() {
  return (
    <div className="site-wrapper">
      <Header />
      <main id="main-content">
        <Hero />
        <FeaturedApp />
        <AppShowcase />
        <WhyOurApps />
        <About />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
