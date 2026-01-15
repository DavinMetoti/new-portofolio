"use client";

import React, { useState, useEffect } from 'react';
import { FaChevronDown, FaPlay, FaRocket, FaCode, FaPalette, FaMobile } from 'react-icons/fa';

const Opening: React.FC<{ onEnter: () => void }> = ({ onEnter }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    setTimeout(() => setIsVisible(true), 100);
    setTimeout(() => setShowContent(true), 500);
  }, []);

  const handleEnter = () => {
    // Add exit animation
    setIsVisible(false);
    setTimeout(() => {
      onEnter();
    }, 500);
  };

  const features = [
    { icon: <FaCode className="text-2xl" />, text: "Clean Code" },
    { icon: <FaPalette className="text-2xl" />, text: "Modern Design" },
    { icon: <FaMobile className="text-2xl" />, text: "Responsive" },
    { icon: <FaRocket className="text-2xl" />, text: "Performance" }
  ];

  return (
    <div className={`fixed inset-0 z-50 bg-gradient-to-br from-[#242734] via-[#1a1a2e] to-[#16213e] flex items-center justify-center transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated background shapes */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#F5B841]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F5B841]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#F5B841]/20 rounded-full blur-2xl animate-ping" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Logo/Brand */}
        <div className={`transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-6xl md:text-8xl font-bold text-[#F5B841] mb-4 animate-pulse">
            D<span className="text-white">M</span>
          </div>
          <div className="w-24 h-1 bg-[#F5B841] mx-auto mb-8"></div>
        </div>

        {/* Main Title */}
        <div className={`transition-all duration-1000 delay-300 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Welcome to My
            <span className="block text-[#F5B841] mt-2">Digital Portfolio</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
            Discover my journey as a Fullstack Developer through innovative projects,
            cutting-edge technologies, and creative solutions that bring ideas to life.
          </p>
        </div>

        {/* Features Grid */}
        <div className={`transition-all duration-1000 delay-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-2xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-4 bg-[#3d4451]/50 backdrop-blur-sm rounded-xl border border-[#F5B841]/20 hover:border-[#F5B841]/40 transition-all duration-300 group"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="text-[#F5B841] mb-2 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <span className="text-white text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className={`transition-all duration-1000 delay-700 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button
            onClick={handleEnter}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#F5B841] text-black font-bold text-lg rounded-full hover:bg-[#F5B841]/90 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-[#F5B841]/30 mb-8"
          >
            <FaPlay className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
            Enter Portfolio
            <FaRocket className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>

      {/* Exit Animation Overlay */}
      <div className={`absolute inset-0 bg-black transition-opacity duration-500 ${!isVisible ? 'opacity-100' : 'opacity-0'} pointer-events-none`}></div>
    </div>
  );
};

export default Opening;
