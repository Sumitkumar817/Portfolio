import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import Canvas3D from './components/Canvas3D.jsx';
import CursorLight from './components/CursorLight.jsx';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState({ show: false, message: '' });

  const showToastNotification = (msg) => {
    setToast({ show: true, message: msg });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 3200);
  };

  const handleDownloadCV = () => {
    showToastNotification("Opening Sumit Kumar's Resume... 📄");
    window.open("https://drive.google.com/file/d/13CUQ3ofWb7deoGt_apYFFd7ANIFyfpUv/view?usp=drivesdk", "_blank", "noopener,noreferrer");
  };

  // Scroll section active state observer
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-[#f1f1f1] selection:bg-[#7c3aed]/40 selection:text-white overflow-hidden">
      
      {/* 3D CANVAS & CURSOR LIGHTING BACKGROUND */}
      <Canvas3D />
      <CursorLight />

      {/* FIXED NAVBAR */}
      <Navbar activeSection={activeSection} onDownloadCV={handleDownloadCV} />

      {/* SECTIONS */}
      <main className="relative z-10">
        <Hero />
        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#a855f7]/20 to-transparent"></div>

        <About />
        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#a855f7]/20 to-transparent"></div>

        <Skills />
        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#a855f7]/20 to-transparent"></div>

        <Projects />
        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#a855f7]/20 to-transparent"></div>

        <Experience />
        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#a855f7]/20 to-transparent"></div>

        <Certifications />
        <div className="w-full max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#a855f7]/20 to-transparent"></div>

        <Contact onShowToast={showToastNotification} />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* TOAST ALERTS */}
      <Toast toast={toast} onClose={() => setToast({ show: false, message: '' })} />
    </div>
  );
}
