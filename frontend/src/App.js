import React, { useEffect } from 'react';
import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import SkillsShowcase from './components/SkillsShowcase';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="App bg-[#0a0a0a] min-h-screen">
      <Hero />
      <About />
      <SkillsShowcase />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
      <Navigation />
    </div>
  );
}

export default App;