"use client";

import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skill', 'experience', 'project', 'certification', 'contact'];
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(sectionId);
    setIsOpen(false); // Close mobile menu after clicking
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 hover:bg-black/10 backdrop-blur-md shadow-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center py-4">
        {/* Logo */}
        <div className="text-3xl font-bold text-[#F5B841] hover:text-white transition-colors cursor-pointer">
          D<span className="text-white">M</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-8">
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} 
            className={`relative font-medium transition-colors pb-1 ${
              activeSection === 'home' ? 'text-[#F5B841]' : 'text-gray-400 hover:text-white'
            }`}
          >
            Home
            {activeSection === 'home' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F5B841] animate-slide-in"></span>
            )}
          </a>
          <a 
            href="#about" 
            onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} 
            className={`relative font-medium transition-colors pb-1 ${
              activeSection === 'about' ? 'text-[#F5B841]' : 'text-gray-400 hover:text-white'
            }`}
          >
            About
            {activeSection === 'about' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F5B841] animate-slide-in"></span>
            )}
          </a>
          <a 
            href="#skill" 
            onClick={(e) => { e.preventDefault(); scrollToSection('skill'); }} 
            className={`relative font-medium transition-colors pb-1 ${
              activeSection === 'skill' ? 'text-[#F5B841]' : 'text-gray-400 hover:text-white'
            }`}
          >
            Skill
            {activeSection === 'skill' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F5B841] animate-slide-in"></span>
            )}
          </a>
          <a 
            href="#experience" 
            onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }} 
            className={`relative font-medium transition-colors pb-1 ${
              activeSection === 'experience' ? 'text-[#F5B841]' : 'text-gray-400 hover:text-white'
            }`}
          >
            Experience
            {activeSection === 'experience' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F5B841] animate-slide-in"></span>
            )}
          </a>
          <a 
            href="#project" 
            onClick={(e) => { e.preventDefault(); scrollToSection('project'); }} 
            className={`relative font-medium transition-colors pb-1 ${
              activeSection === 'project' ? 'text-[#F5B841]' : 'text-gray-400 hover:text-white'
            }`}
          >
            Project
            {activeSection === 'project' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F5B841] animate-slide-in"></span>
            )}
          </a>
          <a 
            href="#certification" 
            onClick={(e) => { e.preventDefault(); scrollToSection('certification'); }} 
            className={`relative font-medium transition-colors pb-1 ${
              activeSection === 'certification' ? 'text-[#F5B841]' : 'text-gray-400 hover:text-white'
            }`}
          >
            Certification
            {activeSection === 'certification' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F5B841] animate-slide-in"></span>
            )}
          </a>
          <a 
            href="#contact" 
            onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} 
            className={`relative font-medium transition-colors pb-1 ${
              activeSection === 'contact' ? 'text-[#F5B841]' : 'text-gray-400 hover:text-white'
            }`}
          >
            Contact
            {activeSection === 'contact' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F5B841] animate-slide-in"></span>
            )}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {/* Hamburger Icon */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-16 right-6 bg-black/80 backdrop-blur-md p-4 rounded shadow-lg border border-white/10">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} 
              className={`block font-medium transition-colors py-2 ${
                activeSection === 'home' ? 'text-[#F5B841] border-l-2 border-[#F5B841] pl-2' : 'text-gray-400 hover:text-white'
              }`}
            >
              Home
            </a>
            <a 
              href="#about" 
              onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} 
              className={`block font-medium transition-colors py-2 ${
                activeSection === 'about' ? 'text-[#F5B841] border-l-2 border-[#F5B841] pl-2' : 'text-gray-400 hover:text-white'
              }`}
            >
              About
            </a>
            <a 
              href="#skill" 
              onClick={(e) => { e.preventDefault(); scrollToSection('skill'); }} 
              className={`block font-medium transition-colors py-2 ${
                activeSection === 'skill' ? 'text-[#F5B841] border-l-2 border-[#F5B841] pl-2' : 'text-gray-400 hover:text-white'
              }`}
            >
              Skill
            </a>
            <a 
              href="#experience" 
              onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }} 
              className={`block font-medium transition-colors py-2 ${
                activeSection === 'experience' ? 'text-[#F5B841] border-l-2 border-[#F5B841] pl-2' : 'text-gray-400 hover:text-white'
              }`}
            >
              Experience
            </a>
            <a 
              href="#project" 
              onClick={(e) => { e.preventDefault(); scrollToSection('project'); }} 
              className={`block font-medium transition-colors py-2 ${
                activeSection === 'project' ? 'text-[#F5B841] border-l-2 border-[#F5B841] pl-2' : 'text-gray-400 hover:text-white'
              }`}
            >
              Project
            </a>
            <a 
              href="#certification" 
              onClick={(e) => { e.preventDefault(); scrollToSection('certification'); }} 
              className={`block font-medium transition-colors py-2 ${
                activeSection === 'certification' ? 'text-[#F5B841] border-l-2 border-[#F5B841] pl-2' : 'text-gray-400 hover:text-white'
              }`}
            >
              Certification
            </a>
            <a 
              href="#contact" 
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} 
              className={`block font-medium transition-colors py-2 ${
                activeSection === 'contact' ? 'text-[#F5B841] border-l-2 border-[#F5B841] pl-2' : 'text-gray-400 hover:text-white'
              }`}
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;