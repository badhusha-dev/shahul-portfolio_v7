import React from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar/Navbar';
import Footer from './components/layout/Footer/Footer';
import Hero from './components/sections/Hero/Hero';
import About from './components/sections/About/About';
import Skills from './components/sections/Skills/Skills';
import Projects from './components/sections/Projects/Projects';
import FeaturedProjects from './components/sections/FeaturedProjects/FeaturedProjects';
import Experience from './components/sections/Experience/Experience';
import HireMe from './components/sections/HireMe/HireMe';
import Contact from './components/sections/Contact/Contact';

function App() {
  return (
    <div className="app">
      <Toaster position="bottom-right" toastOptions={{ duration: 4000 }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <FeaturedProjects />
        <Projects />
        <Experience />
        <HireMe />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
