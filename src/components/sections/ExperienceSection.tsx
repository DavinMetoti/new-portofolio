"use client";

import React, { useState } from 'react';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaChevronDown, FaChevronUp, FaCode } from 'react-icons/fa';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import { useParallax } from '../../hooks/useParallax';

const ExperienceSection: React.FC = () => {
  const parallaxRef = useParallax(0.08);
  const [expandedItems, setExpandedItems] = useState<{ [key: string]: boolean }>({});

  const toggleExpanded = (period: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [period]: !prev[period]
    }));
  };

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
        company: "Digital Solutions Ltd",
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

  return (
    <section id="experience" className="relative min-h-screen bg-[#242734] flex items-center overflow-hidden pt-20 pb-32 lg:pt-22 lg:pb-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div ref={parallaxRef} className="transition-transform duration-100">
          {/* Section Title */}
          <AnimateOnScroll className="animate-fade-in">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Work Experience
              </h2>
              <div className="w-32 h-1 bg-[#F5B841] mx-auto mb-8"></div>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
                My professional journey and key achievements throughout my career
              </p>
            </div>
          </AnimateOnScroll>

          {/* Timeline Container */}
          <div className="relative max-w-6xl mx-auto">
            {/* Timeline Line - Hidden on Mobile */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F5B841] via-[#F5B841]/50 to-[#F5B841] rounded-full"></div>

            {experiences.map((exp, index) => {
              const isExpanded = expandedItems[exp.period];
              const displayAchievements = isExpanded ? exp.achievements : exp.achievements.slice(0, 3);

              return (
                <AnimateOnScroll
                  key={exp.period}
                  className={`animate-fade-in-delay-${index % 3 + 1}`}
                >
                  {/* Desktop Layout */}
                  <div className={`hidden md:flex items-center mb-12 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}>
                    {/* Timeline Dot - Desktop */}
                    <div className="absolute lg:hidden block left-1/2 transform -translate-x-1/2 w-8 h-8 bg-[#F5B841] rounded-full border-4 border-[#242734] z-20 shadow-lg">
                      <div className="absolute inset-0 bg-[#F5B841] rounded-full animate-pulse opacity-50"></div>
                    </div>

                    {/* Achievements Card (Main Side) */}
                    <div className={`w-5/12 ml-0 ${
                      index % 2 === 0 ? 'pr-12' : 'pl-12'
                    }`}>
                      <div className="bg-[#242734] rounded-xl p-6 border border-[#F5B841]/20 shadow-xl hover:shadow-2xl hover:shadow-[#F5B841]/10 transition-all duration-500 hover:border-[#F5B841]/40">
                        <h4 className="text-[#F5B841] font-semibold mb-4 flex items-center">
                          <FaBriefcase className="mr-2" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-3">
                          {displayAchievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start text-gray-300 text-sm leading-relaxed">
                              <div className="w-2 h-2 bg-[#F5B841] rounded-full mr-3 mt-2 flex-shrink-0"></div>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                        {exp.achievements.length > 3 && (
                          <button
                            onClick={() => toggleExpanded(exp.period)}
                            className="mt-4 flex items-center text-[#F5B841] hover:text-white transition-colors duration-300 text-sm font-medium"
                          >
                            {isExpanded ? (
                              <>
                                <FaChevronUp className="mr-1" />
                                Show Less
                              </>
                            ) : (
                              <>
                                <FaChevronDown className="mr-1" />
                                Show {exp.achievements.length - 3} More
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Main Card on Opposite Side */}
                    <div className={`w-5/12 ${
                      index % 2 === 0 ? 'pl-12' : 'pr-12'
                    }`}>
                      <div className="bg-[#3d4451] rounded-xl p-6 border border-[#F5B841]/20 shadow-xl hover:shadow-2xl hover:shadow-[#F5B841]/10 transition-all duration-500 hover:border-[#F5B841]/40 group">
                        {/* Header */}
                        <div className="mb-4">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#F5B841] transition-colors duration-300">
                                {exp.position}
                              </h3>
                              <p className="text-[#F5B841] font-medium text-base">
                                {exp.company}
                              </p>
                            </div>
                          </div>

                          {/* Period and Location */}
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-3 pt-3 border-t border-gray-600">
                            <div className="flex items-center text-gray-400 text-sm">
                              <FaCalendarAlt className="mr-2 text-[#F5B841]" />
                              <span className="font-medium">{exp.period}</span>
                            </div>
                            <div className="flex items-center text-gray-400 text-sm">
                              <FaMapMarkerAlt className="mr-2 text-[#F5B841]" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="text-white font-semibold mb-3 flex items-center">
                            <FaCode className="mr-2 text-[#F5B841]" />
                            Technologies
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.slice(0, 6).map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-[#F5B841]/20 text-[#F5B841] text-xs rounded-md border border-[#F5B841]/30 font-medium hover:bg-[#F5B841]/30 transition-colors duration-300"
                              >
                                {tech}
                              </span>
                            ))}
                            {exp.technologies.length > 6 && (
                              <span className="px-2 py-1 bg-gray-600 text-gray-300 text-xs rounded-md font-medium">
                                +{exp.technologies.length - 6}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Layout */}
                  <div className="md:hidden relative mb-12 min-h-[200px]">
                    {/* Mobile Timeline Line */}
                    <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-[#F5B841]/30"></div>

                    {/* Mobile Timeline Dot */}
                    <div className="absolute left-3 top-4 w-6 h-6 bg-[#F5B841] rounded-full border-4 border-[#242734] z-10 shadow-lg">
                      <div className="absolute inset-0 bg-[#F5B841] rounded-full animate-pulse opacity-50"></div>
                    </div>

                    {/* Mobile Content Container */}
                    <div className="ml-16 space-y-4">
                      {/* Main Card - Mobile */}
                      <div className="bg-[#3d4451] rounded-lg p-4 border border-[#F5B841]/20 hover:bg-[#F5B841]/5 transition-all duration-300 hover:shadow-lg hover:shadow-[#F5B841]/20">
                        {/* Header */}
                        <div className="mb-3">
                          <div className="flex flex-col">
                            <h3 className="text-base font-bold text-white mb-1">
                              {exp.position}
                            </h3>
                            <p className="text-[#F5B841] font-medium text-sm">
                              {exp.company}
                            </p>
                          </div>

                          {/* Period and Location */}
                          <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-gray-600">
                            <div className="flex items-center text-gray-400 text-xs">
                              <FaCalendarAlt className="mr-2 text-[#F5B841]" />
                              <span className="font-medium">{exp.period}</span>
                            </div>
                            <div className="flex items-center text-gray-400 text-xs">
                              <FaMapMarkerAlt className="mr-2 text-[#F5B841]" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="text-white font-medium mb-2 flex items-center text-sm">
                            <FaCode className="mr-2 text-[#F5B841]" />
                            Technologies
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {exp.technologies.slice(0, 4).map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-[#F5B841]/20 text-[#F5B841] text-xs rounded border border-[#F5B841]/30 font-medium"
                              >
                                {tech}
                              </span>
                            ))}
                            {exp.technologies.length > 4 && (
                              <span className="px-2 py-1 bg-gray-600 text-gray-300 text-xs rounded font-medium">
                                +{exp.technologies.length - 4}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Achievements Card - Mobile */}
                      <div className="bg-[#242734] rounded-lg p-4 border border-[#F5B841]/20">
                        <h4 className="text-[#F5B841] font-medium mb-3 flex items-center text-sm">
                          <FaBriefcase className="mr-2" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {displayAchievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start text-gray-300 text-xs leading-relaxed">
                              <div className="w-1.5 h-1.5 bg-[#F5B841] rounded-full mr-2 mt-2 flex-shrink-0"></div>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                        {exp.achievements.length > 3 && (
                          <button
                            onClick={() => toggleExpanded(exp.period)}
                            className="mt-3 flex items-center text-[#F5B841] hover:text-white transition-colors duration-300 text-xs font-medium"
                          >
                            {isExpanded ? (
                              <>
                                <FaChevronUp className="mr-1" />
                                Show Less
                              </>
                            ) : (
                              <>
                                <FaChevronDown className="mr-1" />
                                Show {exp.achievements.length - 3} More
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
