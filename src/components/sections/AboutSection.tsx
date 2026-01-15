"use client";

import React from 'react';
import Image from 'next/image';
import { FaCode, FaMobile, FaServer, FaDatabase } from 'react-icons/fa';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import { useParallax } from '../../hooks/useParallax';

const AboutSection: React.FC = () => {
  const imageParallaxRef = useParallax(0.12);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="relative min-h-screen bg-[#242734] flex items-center overflow-hidden py-16 lg:py-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Content */}
          <AnimateOnScroll className="animate-fade-in-left">
            <div className="text-white space-y-4 sm:space-y-5 lg:space-y-6 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                About Me
              </h2>
              <div className="w-24 h-1 bg-[#F5B841] mx-auto lg:mx-0 mb-6"></div>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Experienced web and mobile developer with over 3 years of professional experience in both corporate and startup environments. Graduated from SMK Negeri 7 Semarang, majoring in Information Systems, Networking, and Applications
                , with a strong foundation in software development and information technology.
              </p>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Currently pursuing a Bachelor’s degree (S1) at Universitas Terbuka, while actively building scalable, efficient, and user-friendly digital solutions. 
                Skilled in developing modern web and mobile applications with a strong focus on performance, clean architecture, and usability. 
                Proven ability to adapt quickly, collaborate in cross-functional teams, and deliver high-quality products that provide real business value.
              </p>

              <div className="flex justify-center lg:justify-start">
                <button onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="inline-flex items-center gap-2 text-[#F5B841] hover:gap-4 transition-all font-medium text-sm sm:text-base pt-2">
                  Get in touch
                  <span>→</span>
                </button>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right Side - Image */}
          <AnimateOnScroll className="animate-fade-in-right">
            <div ref={imageParallaxRef} className="relative transition-transform duration-100 lg:pt-0 pt-20">
              <div className="relative w-64 sm:w-80 lg:w-[500px] mx-auto lg:mx-0 overflow-hidden rounded-lg shadow-2xl transition-all duration-500 group">
                  <Image
                      src="/images/about-image.jpeg"
                      alt="About Davin Metoti"
                      width={500}
                      height={600}
                      className="object-cover w-full h-full transition-transform duration-700 ease-in-out scale-150 group-hover:scale-[1.55]"
                  />
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;