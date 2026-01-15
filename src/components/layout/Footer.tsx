"use client";

import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skill' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'project' },
    { name: 'Certifications', id: 'certification' },
    { name: 'Contact', id: 'contact' }
  ];

  const socialLinks = [
    {
      icon: <FaGithub className="text-xl" />,
      link: "https://github.com/davinmetoti",
      label: "GitHub"
    },
    {
      icon: <FaLinkedin className="text-xl" />,
      link: "https://linkedin.com/in/davinmetoti",
      label: "LinkedIn"
    },
    {
      icon: <FaInstagram className="text-xl" />,
      link: "https://instagram.com/davinmetoti",
      label: "Instagram"
    },
    {
      icon: <FaEnvelope className="text-xl" />,
      link: "mailto:davinmetoti@gmail.com",
      label: "Email"
    }
  ];

  return (
    <footer className="bg-[#242734] border-t border-[#F5B841]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="text-3xl font-bold text-[#F5B841]">
              D<span className="text-white">M</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Fullstack Developer passionate about <br />creating efficient, scalable, and user-friendly digital solutions.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 bg-[#3d4451] rounded-lg border border-[#F5B841]/20 text-gray-400 hover:border-[#F5B841]/40 hover:bg-[#F5B841]/10 hover:text-[#F5B841] transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.id)}
                  className="text-gray-300 hover:text-[#F5B841] transition-colors duration-300 text-sm text-left"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Get In Touch</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-300">
                <span className="block text-gray-400">Email:</span>
                davinmetoti@gmail.com
              </p>
              <p className="text-gray-300">
                <span className="block text-gray-400">Location:</span>
                Semarang, Indonesia
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#F5B841]/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {currentYear} Davin Metoti. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Built with <span className="text-[#F5B841]">♥</span> using Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
