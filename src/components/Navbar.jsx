import React, { useState, useEffect } from 'react';

export default function Navbar({ activeSection, onDownloadCV }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/10 shadow-lg py-3'
          : 'bg-[#0a0a0f]/80 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between">
        {/* LOGO */}
        <a href="#home" className="text-2xl font-bold text-[#f1f1f1] tracking-tight">
          Sumit<span className="text-[#a855f7]">.</span>
        </a>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.name.toLowerCase();
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#f1f1f1] border-b-2 border-[#a855f7] pb-1'
                    : 'text-[#9ca3af] hover:text-[#f1f1f1]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* CV BUTTON & HAMBURGER */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onDownloadCV}
            className="hidden sm:flex items-center gap-2 px-4 py-2 border border-white/25 hover:border-[#a855f7] bg-transparent hover:bg-[#7c3aed]/10 text-xs font-medium text-[#f1f1f1] rounded-lg transition-all duration-200"
          >
            Download CV <i className="fa-solid fa-paper-plane text-[0.7rem] text-[#a855f7]"></i>
          </button>

          {/* MOBILE HAMBURGER BUTTON */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#9ca3af] hover:text-white p-2 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0a0f]/95 border-b border-white/10 px-6 py-6 transition-all duration-300 animate-fadeIn">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium ${
                  activeSection === link.name.toLowerCase()
                    ? 'text-[#a855f7]'
                    : 'text-[#9ca3af] hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDownloadCV();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border border-[#a855f7] bg-[#7c3aed]/10 text-sm font-medium text-[#f1f1f1] rounded-lg"
              >
                Download CV <i className="fa-solid fa-paper-plane text-xs text-[#a855f7]"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
