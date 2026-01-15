"use client";

import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import SkillSection from '../components/sections/SkillSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ProjectSection from '../components/sections/ProjectSection';
import CertificationSection from '../components/sections/CertificationSection';
import ContactSection from '../components/sections/ContactSection';
import Footer from '../components/layout/Footer';
import Opening from '../components/layout/Opening';
import { useState } from 'react';

export default function Home() {
  const [showPortfolio, setShowPortfolio] = useState(false);

  const handleEnterPortfolio = () => {
    setShowPortfolio(true);
  };

  if (!showPortfolio) {
    return <Opening onEnter={handleEnterPortfolio} />;
  }

  return (
    <div>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillSection />
      <ExperienceSection />
      <ProjectSection />
      <CertificationSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
