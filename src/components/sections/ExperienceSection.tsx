"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaChevronLeft, FaChevronRight, FaCode, FaCheck } from 'react-icons/fa';
import AnimateOnScroll from '../ui/AnimateOnScroll';

const ExperienceSection: React.FC = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center', skipSnaps: false });
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const experiences = [
    {
      period: "2025 - Present",
      position: "Full Stack Developer",
      company: "PT Lumos Inisiatif Indonesia",
      location: "Jakarta, Indonesia",
      achievements: [
        "Developed and maintained scalable web applications using React and Laravel",
        "Collaborated with cross-functional teams to design, develop, and deploy new features",
        "Implemented RESTful APIs and integrated third-party services to support business requirements",
        "Optimized application performance and database queries, improving response time and system stability",
        "Contributed to code reviews and followed best practices to ensure code quality and maintainability"
      ],
      technologies: ["React", "Laravel", "MySQL", "PostgreSQL", "Git", "Restful APIs"]
    },
    {
      period: "2024 - 2025",
      position: "Full Stack Developer",
      company: "Spec Toolbox Indonesia",
      location: "Semarang, Indonesia",
      achievements: [
        "Converted complex Excel-based civil engineering formulas into automated web-based calculation tools",
        "Developed interactive and user-friendly calculator features using JavaScript and modern frontend practices",
        "Implemented and enhanced application features based on business and engineering requirements",
        "Integrated backend APIs to handle calculation logic, data processing, and system workflows",
        "Collaborated with cross-functional teams to ensure accuracy of engineering calculations and system reliability"
      ],
      technologies: [
        "Laravel",
        "JavaScript",
        "Object-Oriented Programming",
        "SCSS",
        "Git",
        "Civil Engineering Calculations",
      ]
    },
    {
      period: "2022 - 2024",
      position: "IT Support & Full Stack Developer",
      company: "PT Cito Putra Utama",
      location: "Semarang, Indonesia",
      achievements: [
        "Developed and maintained responsive web applications using AngularJS and CodeIgniter",
        "Provided IT support including hardware troubleshooting, network configuration, and system maintenance",
        "Integrated third-party APIs and internal systems to support business operations",
        "Collaborated with UI/UX designers to implement user-friendly and pixel-perfect interfaces",
        "Maintained, debugged, and enhanced legacy systems to improve stability and performance"
      ],
      technologies: [
        "AngularJS",
        "CodeIgniter",
        "MySQL",
        "Oracle",
        "Git",
        "Networking",
        "Hardware Maintenance"
      ]
    },
    {
      period: "2021 - 2022",
      position: "DevOps Engineer Intern",
      company: "PT Global Nusantara Media",
      location: "DI Yogyakarta, Indonesia",
      achievements: [
        "Learned and worked with server virtualization using Proxmox for development and deployment environments",
        "Configured and managed Linux servers using Ubuntu for hosting web applications",
        "Deployed and maintained websites on Linux servers, ensuring availability and basic security",
        "Assisted in server and network management using MikroTik Winbox",
        "Supported infrastructure-related tasks including server monitoring, troubleshooting, and basic networking"
      ],
      technologies: [
        "Proxmox",
        "Ubuntu Linux",
        "Website Deployment",
        "Winbox",
        "Networking",
        "Installation & Configuration Servers"
      ]
    }
  ];

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section id="experience" className="relative min-h-screen bg-[#242734] text-white flex items-center overflow-hidden pt-24 pb-32">
      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-[350px] h-[350px] bg-[#F5B841]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-[10%] w-[350px] h-[350px] bg-[#F5B841]/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Header */}
          <AnimateOnScroll className="animate-fade-in">
            <div className="text-center mb-12">
              <span className="text-[#F5B841] text-sm font-semibold tracking-wider uppercase bg-[#F5B841]/10 px-4 py-2 rounded-full border border-[#F5B841]/20">
                My Career Path
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mt-5 mb-4">
                Work Experience
              </h2>
              <div className="w-24 h-1.5 bg-[#F5B841] mx-auto rounded-full mb-6"></div>
              <p className="text-gray-300 text-base max-w-xl mx-auto leading-relaxed">
                Browse through my professional journey and achievements.
              </p>
            </div>
          </AnimateOnScroll>

          {/* Carousel Section */}
          <div className="relative">
            {/* Embla Carousel Viewport */}
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="flex-[0_0_100%] min-w-0 px-2 sm:px-4">
                    {/* Compact Card */}
                    <div className="bg-[#3d4451]/30 backdrop-blur-sm border border-white/5 rounded-2xl p-6 md:p-8 hover:border-[#F5B841]/30 transition-all duration-500 shadow-xl max-w-2xl mx-auto">

                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5 pb-5 border-b border-white/5">
                        <div>
                          <div className="inline-flex items-center text-xs font-semibold text-[#F5B841] bg-[#F5B841]/10 px-2.5 py-1 rounded-md mb-2">
                            <FaCalendarAlt className="mr-1.5" />
                            {exp.period}
                          </div>
                          <h3 className="text-lg md:text-xl font-bold text-white">
                            {exp.position}
                          </h3>
                          <p className="text-[#F5B841] font-semibold text-sm mt-1">
                            {exp.company}
                          </p>
                        </div>

                        {/* Location */}
                        <div className="flex items-center text-xs text-gray-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 self-start sm:self-auto">
                          <FaMapMarkerAlt className="mr-1.5 text-[#F5B841]" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Achievements */}
                      <div className="mb-5">
                        <h4 className="text-[#F5B841]/90 font-semibold text-xs tracking-wider uppercase mb-3 flex items-center gap-1.5">
                          <FaBriefcase className="w-3 h-3" />
                          Achievements
                        </h4>
                        <ul className="space-y-2.5">
                          {exp.achievements.map((achievement, actIdx) => (
                            <li key={actIdx} className="flex items-start text-gray-300 text-xs md:text-sm leading-relaxed">
                              <span className="p-0.5 bg-[#F5B841]/10 rounded-full mr-2.5 mt-0.5 flex-shrink-0 border border-[#F5B841]/20">
                                <FaCheck className="w-1.5 h-1.5 text-[#F5B841]" />
                              </span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className="pt-5 border-t border-white/5">
                        <h4 className="text-gray-400 font-semibold text-[10px] tracking-wider uppercase mb-2.5 flex items-center gap-1.5">
                          <FaCode className="text-[#F5B841]" />
                          Tech Stack
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className="px-2.5 py-1 bg-white/5 text-gray-300 text-xs rounded-md border border-white/5 font-medium hover:border-[#F5B841]/40 hover:bg-[#F5B841]/10 hover:text-[#F5B841] transition-all duration-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons (Desktop side buttons, Mobile bottom buttons) */}
            <div className="flex justify-between items-center mt-8 max-w-2xl mx-auto px-4">
              {/* Prev Button */}
              <button
                onClick={scrollPrev}
                disabled={!prevBtnEnabled}
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${prevBtnEnabled
                    ? 'border-[#F5B841]/30 bg-[#F5B841]/10 text-[#F5B841] hover:bg-[#F5B841] hover:text-[#242734] cursor-pointer'
                    : 'border-white/5 bg-white/5 text-gray-600 cursor-not-allowed'
                  }`}
                aria-label="Previous slide"
              >
                <FaChevronLeft className="w-4 h-4" />
              </button>

              {/* Pagination Dots */}
              <div className="flex gap-2">
                {scrollSnaps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollTo(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === selectedIndex
                        ? 'bg-[#F5B841] w-6'
                        : 'bg-white/20 hover:bg-white/40'
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={scrollNext}
                disabled={!nextBtnEnabled}
                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${nextBtnEnabled
                    ? 'border-[#F5B841]/30 bg-[#F5B841]/10 text-[#F5B841] hover:bg-[#F5B841] hover:text-[#242734] cursor-pointer'
                    : 'border-white/5 bg-white/5 text-gray-600 cursor-not-allowed'
                  }`}
                aria-label="Next slide"
              >
                <FaChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>
    );
  };

  export default ExperienceSection;
