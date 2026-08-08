import React from 'react';
import TiltCard from './TiltCard.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import profileImg from '../../../image-removebg-preview.png';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] pt-28 pb-16 px-6 md:px-16 hero-starfield flex flex-col md:flex-row items-center justify-between gap-12 overflow-hidden max-w-7xl mx-auto z-20">

      {/* HERO LEFT (Scroll SLIDE IN FROM LEFT) */}
      <ScrollReveal direction="left" duration={800} className="flex-1 max-w-2xl z-10">

        {/* AVAILABLE FOR WORK BADGE */}
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9ca3af] bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6 backdrop-blur-md shadow-lg hover:border-[#a855f7]/50 transition-all duration-300">
          <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e] shadow-[0_0_10px_#22c55e] animate-pulse-dot"></span>
          <span className="tracking-wide">Available for work</span>
        </div>

        {/* HEADINGS */}
        <div className="space-y-1">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#f1f1f1] leading-tight tracking-tight flex items-center gap-3">
            Hi, I'm Sumit <span className="inline-block animate-wave origin-bottom-right">👋</span>
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#f1f1f1] leading-tight tracking-tight">
            I build modern
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] via-[#c084fc] to-[#7c3aed] leading-tight tracking-tight drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">
            web experiences.
          </h1>
        </div>

        {/* PARAGRAPH */}
        <p className="mt-6 text-base sm:text-lg text-[#9ca3af] leading-relaxed max-w-lg">
          I'm a <strong className="text-[#f1f1f1] font-semibold">Mern Stack Developer</strong> passionate about building beautiful, fast and user-friendly websites &amp; applications.
        </p>

        {/* CTA BUTTONS */}
        <div className="mt-8 flex flex-wrap gap-4 items-center">
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-[#7c3aed] to-[#a855f7] hover:from-[#a855f7] hover:to-[#7c3aed] text-white rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_25px_rgba(124,58,237,0.4)] hover:shadow-[0_15px_35px_rgba(168,85,247,0.6)] cursor-pointer"
          >
            View My Work <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white/[0.03] border border-white/20 hover:border-[#a855f7] hover:bg-[#7c3aed]/10 text-[#f1f1f1] rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-1 backdrop-blur-md cursor-pointer"
          >
            Contact Me <i className="fa-regular fa-paper-plane text-xs"></i>
          </a>
        </div>

        {/* SOCIAL LINKS */}
        <div className="mt-10 flex items-center gap-3">
          <a
            href="https://github.com/Sumitkumar817"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] text-[#9ca3af] hover:text-[#a855f7] hover:border-[#a855f7] hover:bg-[#7c3aed]/15 flex items-center justify-center text-lg transition-all duration-300 hover:-translate-y-1 hover:rotate-6 shadow-md"
          >
            <i className="fa-brands fa-github"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/sumit-kumar2s205ksk/"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] text-[#9ca3af] hover:text-[#a855f7] hover:border-[#a855f7] hover:bg-[#7c3aed]/15 flex items-center justify-center text-lg transition-all duration-300 hover:-translate-y-1 hover:-rotate-6 shadow-md"
          >
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a
            href="#"
            title="Twitter"
            className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] text-[#9ca3af] hover:text-[#a855f7] hover:border-[#a855f7] hover:bg-[#7c3aed]/15 flex items-center justify-center text-lg transition-all duration-300 hover:-translate-y-1 hover:rotate-6 shadow-md"
          >
            <i className="fa-brands fa-twitter"></i>
          </a>
          <a
            href="mailto:sumitkumar12701@gmail.com"
            title="Email"
            className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.04] text-[#9ca3af] hover:text-[#a855f7] hover:border-[#a855f7] hover:bg-[#7c3aed]/15 flex items-center justify-center text-lg transition-all duration-300 hover:-translate-y-1 hover:-rotate-6 shadow-md"
          >
            <i className="fa-regular fa-envelope"></i>
          </a>
        </div>
      </ScrollReveal>

      {/* HERO RIGHT (Scroll SLIDE IN FROM RIGHT) */}
      <ScrollReveal direction="right" duration={800} delay={150} className="flex-1 relative w-full max-w-[520px] h-[440px] sm:h-[520px] flex items-center justify-center perspective-1200 z-10">

        {/* Outer 3D Rotating Rings */}
        <div className="absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] border border-[#a855f7]/25 rounded-full animate-spin-slow pointer-events-none"></div>
        <div className="absolute w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] border border-dashed border-[#7c3aed]/35 rounded-full animate-spin-reverse pointer-events-none"></div>

        {/* Glow Radial Backdrop */}
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tr from-[#7c3aed]/40 via-[#a855f7]/30 to-purple-600/20 rounded-full filter blur-3xl animate-float-bg"></div>

        {/* 3D Tilt Card wrapping Profile Photo */}
        <TiltCard maxTilt={18} scale={1.05} className="w-[85%] max-w-[380px] z-20">
          <div className="relative preserve-3d flex items-center justify-center">
            {/* Person Image */}
            <img
              src={profileImg}
              alt="Sumit Kumar"
              className="relative z-10 w-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)] drop-shadow-[0_0_25px_rgba(168,85,247,0.5)] animate-float-person"
            />

            {/* FLOATING 3D WIDGET 1: Experience */}
            <div className="absolute -top-4 -left-6 z-30 bg-[#0a0a0f]/90 border border-[#a855f7]/40 px-3.5 py-2 rounded-2xl backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.5)] flex items-center gap-2.5 animate-bounce hover:scale-110 transition-transform">
              <span className="w-8 h-8 rounded-xl bg-[#7c3aed]/20 text-[#a855f7] flex items-center justify-center text-sm font-bold">⚡</span>
              <div>
                <p className="text-[0.65rem] text-[#9ca3af] uppercase font-semibold">Experience</p>
                <p className="text-xs font-extrabold text-[#f1f1f1]">2+ Years</p>
              </div>
            </div>

            {/* FLOATING 3D WIDGET 2: Role */}
            <div className="absolute -bottom-4 -right-6 z-30 bg-[#0a0a0f]/90 border border-[#a855f7]/40 px-4 py-2.5 rounded-2xl backdrop-blur-md shadow-[0_10px_25px_rgba(0,0,0,0.5)] flex items-center gap-2.5 hover:scale-110 transition-transform">
              <span className="w-8 h-8 rounded-xl bg-[#22c55e]/20 text-[#22c55e] flex items-center justify-center text-sm font-bold">🚀</span>
              <div>
                <p className="text-[0.65rem] text-[#9ca3af] uppercase font-semibold">Focus</p>
                <p className="text-xs font-extrabold text-[#f1f1f1]">Full Stack Dev</p>
              </div>
            </div>

          </div>
        </TiltCard>

      </ScrollReveal>

    </section>
  );
}
