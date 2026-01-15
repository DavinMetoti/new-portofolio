"use client";

import React from 'react';
import { FaCertificate, FaAward, FaTrophy, FaMedal } from 'react-icons/fa';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import { useParallax } from '../../hooks/useParallax';

const CertificationSection: React.FC = () => {
  const parallaxRef = useParallax(0.08);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const certifications = [
    {
      title: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2024",
      credentialId: "AWS-SAA-2024-001",
      description: "Demonstrated expertise in designing distributed systems on AWS platform, including architectural best practices for security, reliability, and cost optimization.",
      icon: <FaAward className="text-3xl text-[#F5B841]" />,
      badge: "Professional"
    },
    {
      title: "Google Cloud Professional Developer",
      issuer: "Google Cloud",
      date: "2024",
      credentialId: "GCP-PD-2024-002",
      description: "Certified in building scalable applications and services on Google Cloud Platform using best practices for security, scalability, and reliability.",
      icon: <FaCertificate className="text-3xl text-[#F5B841]" />,
      badge: "Professional"
    },
    {
      title: "Microsoft Certified: Azure Developer Associate",
      issuer: "Microsoft",
      date: "2023",
      credentialId: "AZ-204-2023-003",
      description: "Validated skills in developing solutions for Microsoft Azure, including compute, storage, security, and monitoring capabilities.",
      icon: <FaMedal className="text-3xl text-[#F5B841]" />,
      badge: "Associate"
    },
    {
      title: "Certified Kubernetes Administrator",
      issuer: "Cloud Native Computing Foundation",
      date: "2023",
      credentialId: "CKA-2023-004",
      description: "Demonstrated proficiency in deploying, managing, and troubleshooting Kubernetes clusters in production environments.",
      icon: <FaTrophy className="text-3xl text-[#F5B841]" />,
      badge: "Administrator"
    },
    {
      title: "React Developer Certification",
      issuer: "Meta (Facebook)",
      date: "2023",
      credentialId: "META-REACT-2023-005",
      description: "Completed comprehensive React development course covering advanced concepts, hooks, state management, and performance optimization.",
      icon: <FaCertificate className="text-3xl text-[#F5B841]" />,
      badge: "Developer"
    },
    {
      title: "Node.js Application Developer",
      issuer: "OpenJS Foundation",
      date: "2022",
      credentialId: "NODE-CERT-2022-006",
      description: "Certified in building scalable Node.js applications with expertise in asynchronous programming, API development, and performance optimization.",
      icon: <FaAward className="text-3xl text-[#F5B841]" />,
      badge: "Developer"
    }
  ];

  return (
    <section id="certification" className="relative min-h-screen bg-[#242734] flex items-center overflow-hidden py-16 lg:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div ref={parallaxRef} className="transition-transform duration-100">
          {/* Section Title */}
          <AnimateOnScroll className="animate-fade-in">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Certifications
              </h2>
              <div className="w-32 h-1 bg-[#F5B841] mx-auto mb-8"></div>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
                Professional certifications that validate my expertise and commitment to continuous learning in technology
              </p>
            </div>
          </AnimateOnScroll>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <AnimateOnScroll
                key={cert.credentialId}
                className={`animate-fade-in-delay-${index % 3 + 1}`}
              >
                <div className="bg-[#242734] rounded-xl p-6 border border-[#F5B841]/20 shadow-xl hover:shadow-2xl hover:shadow-[#F5B841]/10 transition-all duration-500 hover:border-[#F5B841]/40 group h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      {cert.icon}
                    </div>
                    <span className="px-3 py-1 bg-[#F5B841]/20 text-[#F5B841] text-xs rounded-full font-medium border border-[#F5B841]/30">
                      {cert.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#F5B841] transition-colors duration-300">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <p className="text-[#F5B841] font-medium text-sm mb-3">
                    {cert.issuer}
                  </p>

                  {/* Date and Credential ID */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div className="flex items-center text-gray-400 text-sm">
                      <span className="font-medium">{cert.date}</span>
                    </div>
                    <div className="text-gray-500 text-xs font-mono">
                      ID: {cert.credentialId}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Call to Action */}
          <AnimateOnScroll className="animate-fade-in-delay-2">
            <div className="text-center mt-16">
              <p className="text-gray-400 mb-6">
                Always learning and expanding my skill set with new technologies
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                  className="inline-flex items-center px-6 py-3 bg-[#F5B841] text-black font-semibold rounded-lg hover:bg-[#F5B841]/90 transition-colors duration-300"
                >
                  <FaCertificate className="mr-2" />
                  Get In Touch
                </button>
                <button
                  onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }}
                  className="inline-flex items-center px-6 py-3 border border-[#F5B841]/30 text-[#F5B841] font-semibold rounded-lg hover:bg-[#F5B841]/10 transition-colors duration-300"
                >
                  View Experience
                </button>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default CertificationSection;
