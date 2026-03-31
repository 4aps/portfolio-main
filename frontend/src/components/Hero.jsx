import React, { useEffect, useState } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/mock';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = portfolioData.personal.tagline;

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0a0a0a]">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      {/* Gradient orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="container mx-auto px-6 z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Title with stagger animation */}
          <div className="mb-6 overflow-hidden">
            <h1 className="text-7xl md:text-8xl font-bold mb-4 animate-slideUp">
              <span className="text-white">{portfolioData.personal.name.split(' ')[0]}</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                {portfolioData.personal.name.split(' ').slice(1).join(' ')}
              </span>
            </h1>
          </div>

          <p className="text-2xl md:text-3xl text-gray-400 mb-8 font-light animate-fadeIn">
            {portfolioData.personal.title}
          </p>

          {/* Typing effect tagline */}
          <div className="h-16 mb-12">
            <p className="text-lg md:text-xl text-gray-500 font-mono">
              {displayText}
              <span className="animate-blink">|</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slideUp">
            <button 
              onClick={() => scrollToSection('projects')}
              className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-purple-600 text-purple-400 rounded-lg font-semibold hover:bg-purple-600/10 transition-all duration-300"
            >
              Get In Touch
            </button>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 justify-center animate-fadeIn">
            <a 
              href={portfolioData.personal.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 border border-gray-700 rounded-lg hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300 group"
            >
              <Github className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors" />
            </a>
            <a 
              href={portfolioData.personal.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 border border-gray-700 rounded-lg hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300 group"
            >
              <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-blue-400 transition-colors" />
            </a>
            <a 
              href={`mailto:${portfolioData.personal.email}`}
              className="p-3 border border-gray-700 rounded-lg hover:border-pink-500 hover:bg-pink-500/10 transition-all duration-300 group"
            >
              <Mail className="w-6 h-6 text-gray-400 group-hover:text-pink-400 transition-colors" />
            </a>
            <a 
              href={`tel:${portfolioData.personal.phone}`}
              className="p-3 border border-gray-700 rounded-lg hover:border-green-500 hover:bg-green-500/10 transition-all duration-300 group"
            >
              <Phone className="w-6 h-6 text-gray-400 group-hover:text-green-400 transition-colors" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-purple-500 rounded-full mt-2 animate-scroll"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;