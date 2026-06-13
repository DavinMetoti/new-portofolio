"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';

const HeroSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const morphContainerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / heroHeight));
      
      const isDesktop = window.innerWidth >= 1024;
      const tx = isDesktop ? progress * (window.innerWidth * 0.46) : 0;
      const ty = isDesktop 
        ? progress * (window.innerHeight * 1.08) 
        : progress * (window.innerHeight * 1.15);
      const scale = 1 - (progress * 0.15);
      const borderRadius = `${progress * 16}px`;

      if (morphContainerRef.current) {
        morphContainerRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
        morphContainerRef.current.style.borderRadius = borderRadius;
      }
      if (headingRef.current) {
        headingRef.current.style.opacity = `${1 - progress}`;
      }
      if (lineRef.current) {
        lineRef.current.style.opacity = `${1 - progress}`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initialize once on mount
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const mouse = { x: -1000, y: -1000, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const gridSpacing = 45;
      const cols = Math.ceil(width / gridSpacing);
      const rows = Math.ceil(height / gridSpacing);

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = c * gridSpacing + gridSpacing / 2;
          const y = r * gridSpacing + gridSpacing / 2;

          let angle = 0;
          let opacity = 0.08;
          let scale = 1;

          if (mouse.active) {
            const dx = mouse.x - x;
            const dy = mouse.y - y;
            const distance = Math.hypot(dx, dy);
            const activeRadius = 250;

            // Point toward the mouse
            angle = Math.atan2(dy, dx);

            if (distance < activeRadius) {
              const factor = 1 - distance / activeRadius;
              opacity = 0.08 + factor * 0.28;
              scale = 1 + factor * 0.4;
            }
          }

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);
          ctx.scale(scale, scale);

          // Draw small vector line (magnetic dash) pointing towards the mouse
          ctx.beginPath();
          ctx.moveTo(-5, 0);
          ctx.lineTo(5, 0);
          // Draw a tiny dot at the tip of the vector
          ctx.arc(5, 0, 1, 0, Math.PI * 2);

          ctx.strokeStyle = `rgba(245, 184, 65, ${opacity})`;
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fill();

          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative z-20 min-h-screen bg-[#3d4451] flex items-center py-20 lg:py-0">
      {/* Interactive Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full relative z-10">
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-12 items-center">
          {/* Left Side - Image & Typography */}
          <div className="text-white order-1 lg:order-1 relative min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] flex items-center">
            
            {/* NAME OVER IMAGE */}
            <h1 
              ref={headingRef}
              className="absolute left-0 top-12 z-20 text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight pointer-events-none"
            >
                Davin<br />Metoti.
            </h1>
 
            {/* LINE */}
            <div 
              ref={lineRef}
              className="absolute left-1 top-[200px] sm:top-[240px] lg:top-[320px] z-20 w-16 sm:w-20 lg:w-24 h-1 bg-[#F5B841] pointer-events-none"
            ></div>
 
            {/* Morphing Image Container */}
            <div className="relative w-full flex justify-center lg:justify-end">
                <div 
                  ref={morphContainerRef}
                  className="relative w-64 sm:w-80 lg:w-[480px] h-[360px] sm:h-[420px] lg:h-[580px] overflow-hidden"
                  style={{
                    transformOrigin: 'top center',
                    zIndex: 30
                  }}
                >
                    <Image
                        src="/images/hero-images.png"
                        alt="Davin Metoti"
                        width={1000}
                        height={1300}
                        className="object-cover w-full h-full"
                        style={{ transform: 'scale(1.30)' }}
                    />
                </div>
            </div>
          </div>
          
          {/* Right Side - Description */}
          <div className="relative order-2 lg:order-2">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Introduction Box */}
              <div className="text-white space-y-3 sm:space-y-4 lg:space-y-4">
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
