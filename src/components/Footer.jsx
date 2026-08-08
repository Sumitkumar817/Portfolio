import React from 'react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 py-10 px-6 md:px-16 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
      {/* LOGO */}
      <a href="#home" className="text-xl font-bold text-[#f1f1f1] tracking-tight">
        Sumit<span className="text-[#a855f7]">.</span>
      </a>

      {/* COPYRIGHT */}
      <p className="text-xs text-[#9ca3af]">
        © {new Date().getFullYear()} Sumit Kumar. All rights reserved.
      </p>

      {/* BACK TO TOP */}
      <button
        onClick={scrollToTop}
        className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] text-[#9ca3af] hover:text-[#a855f7] hover:border-[#a855f7] hover:bg-[#7c3aed]/10 flex items-center justify-center transition-all duration-200"
        title="Back to top"
      >
        <i className="fa-solid fa-arrow-up text-xs"></i>
      </button>
    </footer>
  );
}
