"use client";

import React from 'react';
import Image from 'next/image';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { useParallax } from '../../hooks/useParallax';

const HeroSection: React.FC = () => {
  const imageParallaxRef = useParallax(0.15);
  const textParallaxRef = useParallax(-0.1);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen bg-[#3d4451] flex items-center overflow-hidden py-20 lg:py-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-12 items-center">
          {/* Left Side - Image */}
          <div className="text-white order-1 lg:order-1">            
            <div className="relative flex justify-center lg:justify-end">
                <div ref={imageParallaxRef} className="relative w-64 sm:w-80 lg:w-[600px] overflow-hidden transition-transform duration-100">
                    
                    {/* NAME OVER IMAGE */}
                    <h1 className="absolute top-45 sm:top-20 lg:top-70 z-20 text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
                        Davin<br />Metoti.
                    </h1>

                    {/* LINE */}
                    <div className="absolute top-[280px] sm:top-[340px] lg:top-[460px] left-1 z-20 w-16 sm:w-20 lg:w-24 h-1 bg-[#F5B841]"></div>

                    {/* IMAGE */}
                    <Image
                        src="/images/hero-images.png"
                        alt="Davin Metoti"
                        width={1000}
                        height={1300}
                        className="object-cover w-full relative z-10"
                        style={{ transform: 'scale(1.30)' }}
                    />
                </div>
            </div>
          </div>
          
          {/* Right Side - Description */}
          <div className="relative order-2 lg:order-2">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Introduction Box */}
              <div ref={textParallaxRef} className="text-white space-y-3 sm:space-y-4 lg:space-y-4 transition-transform duration-100">
                <p className="text-gray-400 text-xs sm:text-sm">— Introduction</p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                  Fullstack Developer, <br />based in Indonesia.
                </h2>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Passionate about crafting efficient, scalable, and user-friendly solutions for web and mobile applications, with a strong focus on performance, usability, and clean architecture.
                  I specialize in transforming complex ideas and business requirements into intuitive, elegant, and impactful digital experiences that not only look visually appealing, but also deliver real value, 
                  efficiency, and long-term benefits to users and organizations.
                </p>
                <a onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}  className="inline-flex items-center gap-2 text-[#F5B841] hover:gap-4 transition-all font-medium text-sm sm:text-base pt-2">
                  My story
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default HeroSection;
