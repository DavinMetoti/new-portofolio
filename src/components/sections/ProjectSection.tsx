"use client";

import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaCalendarAlt, FaChevronLeft, FaChevronRight, FaEye, FaTimes } from 'react-icons/fa';
import Image from 'next/image';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import { useParallax } from '../../hooks/useParallax';

interface Project {
  title: string;
  description: string;
  longDescription: string;
  image: string;
  previewImage?: string[];
  technologies: string[];
  date: string;
  featured: boolean;
}

const ProjectSection: React.FC = () => {
  const parallaxRef = useParallax(0.08);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "Buildify - ERP For Building Material",
      description: "A full-stack e-commerce solution with React, Node.js, and MongoDB featuring user authentication, payment integration, and admin dashboard.",
      longDescription: "Built a comprehensive e-commerce platform from scratch with modern technologies. Implemented secure user authentication, integrated Stripe payment processing, and created an intuitive admin dashboard for inventory management. The platform includes features like product search, filtering, shopping cart, order tracking, and user reviews.",
      image: "/images/projects/build/build.png",
      previewImage: ["/images/projects/build/build-2.png", "/images/projects/build/build-3.png", "/images/projects/build/build-4.png", "/images/projects/build/build-5.png", "/images/projects/build/build-6.png", "/images/projects/build/build-7.png"],
      technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe API", "JWT", "Tailwind CSS"],
      date: "2024",
      featured: true
    },
    {
      title: "SCT Mediko ID",
      description: "A responsive weather dashboard with location-based forecasts, interactive maps, and historical weather data visualization.",
      longDescription: "Created a comprehensive weather dashboard that provides accurate weather information using multiple APIs. Features include current weather conditions, 7-day forecasts, interactive weather maps, historical data charts, and location-based services. Implemented geolocation and offline functionality for better user experience.",
      image: "/images/projects/sct-mediko/sct-mediko.png",
      previewImage: ["/images/projects/sct-mediko/sct-mediko-2.png", "/images/projects/sct-mediko/sct-mediko-3.png", "/images/projects/sct-mediko/sct-mediko-4.png", "/images/projects/sct-mediko/sct-mediko-5.png", "/images/projects/sct-mediko/sct-mediko-6.png", "/images/projects/sct-mediko/sct-mediko-7.png"],
      technologies: ["React", "D3.js", "OpenWeather API", "Mapbox", "PWA", "IndexedDB"],
      date: "2023",
      featured: false
    },
    {
      title: "KSP Cahaya Anugrah Sentosa",
      description: "A modern, responsive portfolio website built with Next.js featuring smooth animations and optimized performance.",
      longDescription: "Designed and developed a personal portfolio website showcasing projects and skills. Implemented modern web technologies with focus on performance, accessibility, and user experience. Features include smooth scroll animations, responsive design, dark mode, and SEO optimization.",
      image: "/images/projects/ksp-cas/ksp-cas.png",
      previewImage: ["/images/projects/ksp-cas/ksp-cas.png","/images/projects/ksp-cas/ksp-cas-2.png", "/images/projects/ksp-cas/ksp-cas-3.png", "/images/projects/ksp-cas/ksp-cas-4.png", "/images/projects/ksp-cas/ksp-cas-5.png", "/images/projects/ksp-cas/ksp-cas-6.png"],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
      date: "2023",
      featured: false
    },
    {
      title: "Spec Toolbox",
      description: "A full-featured blog platform with markdown support, SEO optimization, and content management system.",
      longDescription: "Built a complete blog platform with modern content management capabilities. Features include markdown-based content creation, SEO optimization, comment system, social sharing, and analytics integration. Implemented server-side rendering for better performance and search engine visibility.",
      image: "/images/projects/spec-toolbox/spec-toolbox.png",
      technologies: ["Next.js", "Sanity CMS", "GraphQL", "Vercel", "Disqus API"],
      date: "2023",
      previewImage: [],
      featured: false
    },
    {
      title: "CCRA Semarang 2025",
      description: "A property listing and search platform with advanced filtering, map integration, and virtual tours.",
      longDescription: "Developed a comprehensive real estate platform for property listings and searches. Integrated Google Maps for location-based searches, implemented advanced filtering options, and added virtual tour capabilities. Features include property comparison, saved searches, and agent contact forms.",
      image: "/images/projects/ccra/ccra.png",
      technologies: ["React", "Node.js", "MongoDB", "Google Maps API", "Cloudinary", "Stripe"],
      previewImage: ["/images/projects/ccra/ccra.png","/images/projects/ccra/ccra-2.png", "/images/projects/ccra/ccra-3.png", "/images/projects/ccra/ccra-4.png", "/images/projects/ccra/ccra-5.png", "/images/projects/ccra/ccra-6.png"],
      date: "2022",
      featured: false
    },
    {
      title: "Perpustakaan Digital - SMK Negeri 7 Semarang",
      description: "A comprehensive social media management dashboard with analytics, scheduling, and multi-platform integration.",
      longDescription: "Built a social media management platform that allows users to manage multiple social media accounts from a single dashboard. Features include post scheduling, analytics tracking, engagement monitoring, and automated reporting.",
      image: "/images/projects/perpus/perpus.png",
      previewImage: ["/images/projects/perpus/perpus.png","/images/projects/perpus/perpus-2.png", "/images/projects/perpus/perpus-3.png", "/images/projects/perpus/perpus-4.png", "/images/projects/perpus/perpus-5.png", "/images/projects/perpus/perpus-6.png"],
      technologies: ["React", "Node.js", "MongoDB", "Chart.js", "Social APIs", "Socket.io"],
      date: "2022",
      featured: false
    },
    {
      title: "Simulasi OSCE Nasional Mediko.id",
      description: "An online learning platform with course management, video streaming, and progress tracking features.",
      longDescription: "Developed a complete LMS with course creation tools, video streaming capabilities, quiz systems, and student progress tracking. Includes admin panel for content management and analytics.",
      image: "/images/projects/osce/osce.png",
      previewImage: ["/images/projects/osce/osce.png","/images/projects/osce/osce-2.png", "/images/projects/osce/osce-3.png", "/images/projects/osce/osce-4.png", "/images/projects/osce/osce-5.png", "/images/projects/osce/osce-6.png"],
      technologies: ["Next.js", "PostgreSQL", "AWS S3", "Video.js", "Stripe", "JWT"],
      date: "2022",
      featured: false
    },
    {
      title: "HRIS Port O Talents",
      description: "A mobile-first fitness application with workout tracking, progress charts, and social features.",
      longDescription: "Created a fitness tracking app with workout logging, progress visualization, social challenges, and nutrition tracking. Features include custom workout plans and integration with wearable devices.",
      image: "/images/projects/hris-pot/hris-pot.png",
      previewImage: ["/images/projects/hris-pot/hris-pot.png","/images/projects/hris-pot/hris-pot-2.png", "/images/projects/hris-pot/hris-pot-3.png", "/images/projects/hris-pot/hris-pot-4.png", "/images/projects/hris-pot/hris-pot-5.png", "/images/projects/hris-pot/hris-pot-6.png"],
      technologies: ["React Native", "Firebase", "Chart.js", "HealthKit", "Google Fit"],
      date: "2021",
      featured: false
    },
    {
      title: "Sinar Pematang Mulia",
      description: "Real-time cryptocurrency price tracking with portfolio management and market analysis tools.",
      longDescription: "Built a crypto tracking application with real-time price updates, portfolio management, technical analysis charts, and news aggregation. Includes price alerts and market trend analysis.",
      image: "/images/projects/spm/spm.png",
      previewImage: ["/images/projects/spm/spm.png","/images/projects/spm/spm-2.png", "/images/projects/spm/spm-3.png", "/images/projects/spm/spm-4.png", "/images/projects/spm/spm-5.png", "/images/projects/spm/spm-6.png"],
      technologies: ["Vue.js", "CoinGecko API", "Chart.js", "WebSocket", "PWA"],
      date: "2021",
      featured: false
    },
    {
      title: "Lumos Academy",
      description: "A complete event management platform with ticketing, registration, and attendee management.",
      longDescription: "Developed an event management system with online ticketing, event creation tools, attendee management, and payment processing. Includes features for virtual and hybrid events.",
      image: "/images/projects/lumos-academy/lumos-academy.png",
      previewImage: ["/images/projects/lumos-academy/lumos-academy.png","/images/projects/lumos-academy/lumos-academy-2.png", "/images/projects/lumos-academy/lumos-academy-3.png", "/images/projects/lumos-academy/lumos-academy-4.png", "/images/projects/lumos-academy/lumos-academy-5.png", "/images/projects/lumos-academy/lumos-academy-6.png"],
      technologies: ["Angular", "Node.js", "MongoDB", "Stripe", "SendGrid", "Zoom API"],
      date: "2021",
      featured: false
    },
    {
      title: "Schoraa IELTS Preparation",
      description: "A complete event management platform with ticketing, registration, and attendee management.",
      longDescription: "Developed an event management system with online ticketing, event creation tools, attendee management, and payment processing. Includes features for virtual and hybrid events.",
      image: "/images/projects/schoora/schoora.png",
      previewImage: ["/images/projects/schoora/schoora.png","/images/projects/schoora/schoora-2.png", "/images/projects/schoora/schoora-3.png", "/images/projects/schoora/schoora-4.png", "/images/projects/schoora/schoora-5.png", "/images/projects/schoora/schoora-6.png","/images/projects/schoora/schoora-7.png", "/images/projects/schoora/schoora-8.png", "/images/projects/schoora/schoora-9.png"],
      technologies: ["Angular", "Node.js", "MongoDB", "Stripe", "SendGrid", "Zoom API"],
      date: "2021",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  const projectsPerSlide = 6;
  const totalSlides = Math.ceil(otherProjects.length / projectsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const currentProjects = otherProjects.slice(
    currentSlide * projectsPerSlide,
    (currentSlide + 1) * projectsPerSlide
  );

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="project" className="relative min-h-screen bg-[#3d4451] flex items-center overflow-hidden pt-20 pb-50 lg:pt-22 lg:pb-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div ref={parallaxRef} className="transition-transform duration-100">
          {/* Section Title */}
          <AnimateOnScroll className="animate-fade-in">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Featured Projects
              </h2>
              <div className="w-24 h-1 bg-[#F5B841] mx-auto mb-6"></div>
              <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                A showcase of my recent work and personal projects that demonstrate my skills and passion for development
              </p>
            </div>
          </AnimateOnScroll>

          {/* Featured Projects */}
          <div className={`grid gap-8 mb-16 ${featuredProjects.length === 1 ? 'grid-cols-1 place-items-center' : 'grid-cols-1 lg:grid-cols-2'}`}>
            {featuredProjects.map((project, index) => (
              <AnimateOnScroll
                key={project.title}
                className={`animate-fade-in-delay-${index % 3 + 1}`}
              >
                <div className={`bg-[#242734] rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#F5B841]/10 transition-all duration-500 group ${featuredProjects.length === 1 ? 'max-w-2xl w-full' : ''}`}>
                  {/* Project Image */}
                  <div className="relative w-full h-80">
                    <Image src={project.image} alt={project.title} fill className="object-cover" />
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-[#F5B841] transition-colors duration-300">
                        {project.title}
                      </h3>
                      <span className="text-[#F5B841] text-sm font-medium flex items-center">
                        <FaCalendarAlt className="mr-1" />
                        {project.date}
                      </span>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-[#F5B841]/20 text-[#F5B841] text-xs rounded-md border border-[#F5B841]/30 font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-1 bg-gray-600 text-gray-300 text-xs rounded-md font-medium">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                        <button
                          onClick={() => openModal(project)}
                          className="flex items-center px-4 py-2 bg-[#F5B841] text-[#242734] rounded-lg hover:bg-[#F5B841]/80 transition-all duration-300 text-sm font-medium"
                        >
                          <FaEye className="mr-2" />
                          Preview Images
                        </button>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Other Projects */}
          <div className="space-y-8">
            <AnimateOnScroll className="animate-fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white">
                  Other Projects
                </h3>
                <div className="flex items-center gap-4">
                  <span className="text-gray-400 text-sm">
                    {currentSlide + 1} of {totalSlides}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={prevSlide}
                      className="p-2 bg-[#242734] text-gray-400 rounded-lg hover:bg-[#F5B841] hover:text-[#242734] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={totalSlides <= 1}
                    >
                      <FaChevronLeft className="text-sm" />
                    </button>
                    <button
                      onClick={nextSlide}
                      className="p-2 bg-[#242734] text-gray-400 rounded-lg hover:bg-[#F5B841] hover:text-[#242734] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={totalSlides <= 1}
                    >
                      <FaChevronRight className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentProjects.map((project, index) => (
                <AnimateOnScroll
                  key={`${project.title}-${currentSlide}`}
                  className={`animate-fade-in-delay-${index % 3 + 1}`}
                >
                  <div className="bg-[#242734] rounded-lg p-4 hover:bg-[#2a2f3d] transition-all duration-300 hover:shadow-lg hover:shadow-[#F5B841]/10 group h-full flex flex-col">
                    {/* Project Image */}
                    <div className="relative w-full h-50 mb-3">
                      <Image src={project.image} alt={project.title} fill className="object-cover rounded-t-lg" />
                    </div>

                    {/* Project Header */}
                    <div className="mb-3">
                      <h4 className="text-base font-semibold text-white group-hover:text-[#F5B841] transition-colors duration-300 mb-1 line-clamp-2">
                        {project.title}
                      </h4>
                      <div className="flex items-center justify-between">
                        <span className="text-[#F5B841] text-xs font-medium flex items-center">
                          <FaCalendarAlt className="mr-1" />
                          {project.date}
                        </span>
                      </div>
                    </div>

                    {/* Project Description */}
                    <p className="text-gray-300 text-xs leading-relaxed mb-3 flex-1 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 bg-[#F5B841]/20 text-[#F5B841] text-xs rounded border border-[#F5B841]/30 font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-0.5 bg-gray-600 text-gray-300 text-xs rounded font-medium">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex gap-2 mt-auto">
                        <button
                          onClick={() => openModal(project)}
                          className="flex-1 flex items-center justify-center px-3 py-1.5 bg-[#F5B841] text-[#242734] rounded hover:bg-[#F5B841]/80 transition-all duration-300 text-xs font-medium"
                          title="Preview Images"
                        >
                          <FaEye className="mr-1" />
                          Preview
                        </button>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>

            {/* Additional Note */}
            <AnimateOnScroll className="animate-fade-in">
              <div className="text-center mt-8">
                <p className="text-gray-400 text-sm italic">
                  And 10+ more projects that cannot be included as attachments
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>

      {/* Modal for Image Preview */}
      {isModalOpen && selectedProject && selectedProject.previewImage && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-lg flex items-center justify-center z-50 p-4">
          <div className="bg-[#242734] rounded-lg max-w-screen-xl max-h-[90vh] min-w-[70%] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">{selectedProject.title} - Preview Images</h3>
              <button
                onClick={closeModal}
                className="text-white text-2xl hover:text-gray-300"
              >
                <FaTimes />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedProject.previewImage && selectedProject.previewImage.length === 0 && (
                <p className="text-gray-300">No preview images available.</p>
              )}
              {selectedProject.previewImage.map((image, index) => (
                <div key={index} className="relative w-full aspect-video rounded-lg overflow-hidden">
                  <Image
                    src={image}
                    alt={`${selectedProject.title} preview ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectSection;
