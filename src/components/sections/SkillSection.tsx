"use client";

import React from 'react';
import { FaCode, FaMobile, FaServer, FaDatabase, FaTools, FaPalette } from 'react-icons/fa';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import { useParallax } from '../../hooks/useParallax';

const SkillSection: React.FC = () => {
  const animateProgressBars = (element: HTMLElement) => {
    const progressBars = element.querySelectorAll('[data-animate="false"]');
    progressBars.forEach((bar, index) => {
      const htmlBar = bar as HTMLElement;
      const targetWidth = htmlBar.style.getPropertyValue('--target-width');
      setTimeout(() => {
        htmlBar.style.width = targetWidth;
        htmlBar.setAttribute('data-animate', 'true');
      }, index * 100);
    });
  };

  const parallaxRef = useParallax(0.1);
  const skills = [
    {
      icon: <FaCode className="text-2xl text-[#F5B841]" />,
      title: "Frontend Development",
      skills: [
        { name: "React", percentage: 95 },
        { name: "Next.js", percentage: 90 },
        { name: "TypeScript", percentage: 85 },
        { name: "Tailwind CSS", percentage: 90 },
        { name: "JavaScript", percentage: 95 },
        { name: "SCSS", percentage: 80 },
        { name: "Angular", percentage: 75 },
        { name: "Vue", percentage: 70 }
      ]
    },
    {
      icon: <FaServer className="text-2xl text-[#F5B841]" />,
      title: "Backend Development",
      skills: [
        { name: "Node.js", percentage: 90 },
        { name: "Express.js", percentage: 85 },
        { name: "Python", percentage: 80 },
        { name: "Laravel", percentage: 85 },
        { name: "Code Igniter 3", percentage: 75 },
        { name: "REST APIs", percentage: 90 },
        { name: "GraphQL", percentage: 70 },
        { name: "Authentication", percentage: 85 }
      ]
    },
    {
      icon: <FaMobile className="text-2xl text-[#F5B841]" />,
      title: "Mobile Development",
      skills: [
        { name: "React Native", percentage: 75 },
        { name: "Expo", percentage: 70 },
        { name: "iOS", percentage: 60 },
        { name: "Android", percentage: 65 },
        { name: "Cross-platform", percentage: 75 },
        { name: "Cordova", percentage: 60 }
      ]
    },
    {
      icon: <FaDatabase className="text-2xl text-[#F5B841]" />,
      title: "Database & Tools",
      skills: [
        { name: "MongoDB", percentage: 80 },
        { name: "PostgreSQL", percentage: 75 },
        { name: "MySQL", percentage: 85 },
        { name: "Firebase", percentage: 70 },
        { name: "Git", percentage: 95 },
        { name: "Docker", percentage: 75 },
        { name: "AWS", percentage: 65 }
      ]
    }
  ];

  return (
    <section id="skill" className="relative min-h-screen bg-[#3d4451] flex items-center overflow-hidden pt-20 pb-32 lg:pt-8 lg:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div ref={parallaxRef} className="transition-transform duration-100">
          {/* Section Title */}
          <AnimateOnScroll className="animate-fade-in">
            <div className="text-center mb-8 lg:mb-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Skills & Technologies
              </h2>
              <div className="w-24 h-1 bg-[#F5B841] mx-auto mb-6"></div>
              <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                A comprehensive overview of the technologies and tools I use to bring ideas to life
              </p>
            </div>
          </AnimateOnScroll>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-4">
            {skills.map((skill, index) => (
              <AnimateOnScroll
                key={skill.title}
                className={`animate-fade-in-delay-${index % 3 + 1}`}
                onVisible={(element) => animateProgressBars(element)}
              >
                <div className="bg-[#242734] rounded-lg p-6 hover:bg-[#2a2f3d] transition-all duration-300 hover:shadow-sm hover:shadow-[#F5B841]/10 group min-h-[215px] flex flex-col">
                  <div className="text-center mb-4">
                    <div className="p-3 bg-[#3d4451] rounded-lg mx-auto mb-3 group-hover:bg-[#F5B841]/10 transition-colors duration-300 inline-flex items-center justify-center">
                      {skill.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-[#F5B841] transition-colors duration-300">
                      {skill.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                    {skill.skills.map((item, index) => (
                      <div
                        key={item.name}
                        className={`${
                          index >= 4 ? 'col-start-2' : 'col-start-1'
                        }`}
                        style={{ gridRow: index >= 4 ? index - 3 : index + 1 }}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-gray-300 text-sm">{item.name}</span>
                          <span className="text-[#F5B841] text-xs font-medium">{item.percentage}%</span>
                        </div>
                        <div className="w-full bg-[#3d4451] rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-[#F5B841] h-2 rounded-full transition-all duration-1500 ease-out"
                            style={{
                              width: '0%',
                              '--target-width': `${item.percentage}%`,
                              animationDelay: `${index * 0.1}s`
                            } as React.CSSProperties}
                            data-animate="false"
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillSection;