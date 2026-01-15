"use client";

import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaInstagram, FaPaperPlane } from 'react-icons/fa';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import { useParallax } from '../../hooks/useParallax';

const ContactSection: React.FC = () => {
  const parallaxRef = useParallax(0.08);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);

    // You can add actual form submission logic here
    alert('Thank you for your message! I will get back to you soon.');
  };

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-2xl text-[#F5B841]" />,
      title: "Email",
      value: "davinmetoti@gmail.com",
      link: "mailto:davinmetoti@gmail.com"
    },
    {
      icon: <FaPhone className="text-2xl text-[#F5B841]" />,
      title: "Phone",
      value: "+62 812-3456-7890",
      link: "tel:+6281234567890"
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl text-[#F5B841]" />,
      title: "Location",
      value: "Semarang, Indonesia",
      link: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <FaGithub className="text-2xl" />,
      name: "GitHub",
      link: "https://github.com/davinmetoti",
      color: "hover:text-gray-300"
    },
    {
      icon: <FaLinkedin className="text-2xl" />,
      name: "LinkedIn",
      link: "https://linkedin.com/in/davinmetoti",
      color: "hover:text-blue-400"
    },
    {
      icon: <FaInstagram className="text-2xl" />,
      name: "Instagram",
      link: "https://instagram.com/davinmetoti",
      color: "hover:text-pink-400"
    }
  ];

  return (
    <section id="contact" className="relative min-h-screen bg-[#3d4451] flex items-center overflow-hidden py-16 lg:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div ref={parallaxRef} className="transition-transform duration-100">
          {/* Section Title */}
          <AnimateOnScroll className="animate-fade-in">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Get In Touch
              </h2>
              <div className="w-32 h-1 bg-[#F5B841] mx-auto mb-8"></div>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
                I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.
                Let's connect and create something amazing together!
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Side - Contact Info */}
            <AnimateOnScroll className="animate-fade-in-left">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
                  <p className="text-gray-300 mb-8 leading-relaxed">
                    Whether you have a project in mind, want to collaborate, or just want to say hello,
                    I'd love to hear from you. Feel free to reach out through any of the channels below.
                  </p>
                </div>

                {/* Contact Information */}
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.link}
                      className="flex items-center p-4 bg-[#242734] rounded-lg border border-[#F5B841]/20 hover:border-[#F5B841]/40 hover:bg-[#F5B841]/5 transition-all duration-300 group"
                    >
                      <div className="flex-shrink-0 mr-4">
                        {info.icon}
                      </div>
                      <div>
                        <h4 className="text-white font-medium group-hover:text-[#F5B841] transition-colors duration-300">
                          {info.title}
                        </h4>
                        <p className="text-gray-300 text-sm">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Social Links */}
                <div>
                  <h4 className="text-white font-semibold mb-4">Follow Me</h4>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-center w-12 h-12 bg-[#242734] rounded-lg border border-[#F5B841]/20 text-gray-400 hover:border-[#F5B841]/40 hover:bg-[#F5B841]/10 transition-all duration-300 ${social.color}`}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Right Side - Contact Form */}
            <AnimateOnScroll className="animate-fade-in-right">
              <div className="bg-[#242734] rounded-xl p-8 border border-[#F5B841]/20 shadow-xl">
                <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#3d4451] border border-[#F5B841]/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B841] focus:ring-1 focus:ring-[#F5B841] transition-colors duration-300"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#3d4451] border border-[#F5B841]/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B841] focus:ring-1 focus:ring-[#F5B841] transition-colors duration-300"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-[#3d4451] border border-[#F5B841]/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B841] focus:ring-1 focus:ring-[#F5B841] transition-colors duration-300"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-[#3d4451] border border-[#F5B841]/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#F5B841] focus:ring-1 focus:ring-[#F5B841] transition-colors duration-300 resize-none"
                      placeholder="Tell me about your project or just say hello..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center px-6 py-3 bg-[#F5B841] text-black font-semibold rounded-lg hover:bg-[#F5B841]/90 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="mr-2" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
