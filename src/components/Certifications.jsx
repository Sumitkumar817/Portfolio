import React, { useState, useEffect } from 'react';
import TiltCard from './TiltCard.jsx';
import ScrollReveal from './ScrollReveal.jsx';

import hackhazardsImg from '../img/Hackhazards.png';
import bconImg from '../img/bcon campus ambes.png';
import codevedaImg from '../img/codeveda.png';
import gyaanshrotImg from '../img/gyaanshrot.png';
import hackChillImg from '../img/hack&chill.png';
import iitdAmbassadorImg from '../img/iitd campus ambes.png';
import logicrushImg from '../img/logicrush.png';
import lorIitdImg from '../img/lor iitd.png';
import offerletterImg from '../img/offerletter.png';
import wordttoworthImg from '../img/wordttoworth.png';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  // Lock background body scroll when certificate modal popup is active and restore on close
  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      document.body.style.overflowY = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      document.body.style.overflowY = 'auto';
    };
  }, [selectedCert]);

  const certifications = [
    {
      id: 1,
      title: 'Letter of Recommendation (LOR) — IIT Delhi',
      certImage: lorIitdImg,
      icon: 'fa-solid fa-file-contract',
      iconColor: 'text-[#a855f7]',
      bgGradient: 'from-purple-950/90 via-indigo-900/50 to-slate-950',
      glowColor: 'hover:border-[#a855f7]/70 hover:shadow-[0_15px_30px_rgba(168,85,247,0.35)]',
      variant: 'lift',
    },
    {
      id: 2,
      title: 'HackHazards National Hackathon Certificate',
      certImage: hackhazardsImg,
      icon: 'fa-solid fa-trophy',
      iconColor: 'text-[#a855f7]',
      bgGradient: 'from-purple-950/90 via-indigo-900/50 to-slate-950',
      glowColor: 'hover:border-[#a855f7]/70 hover:shadow-[0_15px_30px_rgba(168,85,247,0.35)]',
      variant: 'twist',
    },
    {
      id: 3,
      title: 'CodeVeda 2.0 Hackathon Lead Organizer Certificate',
      certImage: codevedaImg,
      icon: 'fa-solid fa-award',
      iconColor: 'text-amber-400',
      bgGradient: 'from-amber-950/90 via-yellow-900/50 to-slate-950',
      glowColor: 'hover:border-amber-500/70 hover:shadow-[0_15px_30px_rgba(245,158,11,0.35)]',
      variant: 'float',
    },
    {
      id: 4,
      title: 'LogicRush Hackathon Lead Organizer Certificate',
      certImage: logicrushImg,
      icon: 'fa-solid fa-trophy',
      iconColor: 'text-purple-400',
      bgGradient: 'from-purple-950/90 via-indigo-900/50 to-slate-950',
      glowColor: 'hover:border-purple-500/70 hover:shadow-[0_15px_30px_rgba(168,85,247,0.35)]',
      variant: 'flip',
    },
    {
      id: 5,
      title: 'IIT Delhi Campus Ambassador Certificate',
      certImage: iitdAmbassadorImg,
      icon: 'fa-solid fa-graduation-cap',
      iconColor: 'text-cyan-400',
      bgGradient: 'from-cyan-950/90 via-teal-900/50 to-slate-950',
      glowColor: 'hover:border-cyan-500/70 hover:shadow-[0_15px_30px_rgba(6,182,212,0.35)]',
      variant: 'lift',
    },
    {
      id: 6,
      title: 'Hack & Chill National Hackathon Certificate',
      certImage: hackChillImg,
      icon: 'fa-solid fa-award',
      iconColor: 'text-blue-400',
      bgGradient: 'from-blue-950/90 via-indigo-900/50 to-slate-950',
      glowColor: 'hover:border-blue-500/70 hover:shadow-[0_15px_30px_rgba(59,130,246,0.35)]',
      variant: 'twist',
    },
    {
      id: 7,
      title: 'B-Con Campus Ambassador Certificate',
      certImage: bconImg,
      icon: 'fa-solid fa-user-tie',
      iconColor: 'text-emerald-400',
      bgGradient: 'from-emerald-950/90 via-green-900/50 to-slate-950',
      glowColor: 'hover:border-emerald-500/70 hover:shadow-[0_15px_30px_rgba(16,185,129,0.35)]',
      variant: 'float',
    },
    {
      id: 8,
      title: 'Project Management Internship Certificate (Gyaanshrot NGO)',
      certImage: gyaanshrotImg,
      icon: 'fa-solid fa-people-roof',
      iconColor: 'text-cyan-400',
      bgGradient: 'from-cyan-950/90 via-teal-900/50 to-slate-950',
      glowColor: 'hover:border-cyan-500/70 hover:shadow-[0_15px_30px_rgba(6,182,212,0.35)]',
      variant: 'lift',
    },
    {
      id: 9,
      title: 'Web Developer Internship Offer Letter (Sanekt Software Solutions)',
      certImage: offerletterImg,
      icon: 'fa-solid fa-file-signature',
      iconColor: 'text-emerald-400',
      bgGradient: 'from-emerald-950/90 via-teal-900/50 to-slate-950',
      glowColor: 'hover:border-emerald-500/70 hover:shadow-[0_15px_30px_rgba(16,185,129,0.35)]',
      variant: 'flip',
    },
    {
      id: 10,
      title: 'Words To Worth Certificate of Appreciation',
      certImage: wordttoworthImg,
      icon: 'fa-solid fa-award',
      iconColor: 'text-[#a855f7]',
      bgGradient: 'from-purple-950/90 via-pink-900/50 to-slate-950',
      glowColor: 'hover:border-[#a855f7]/70 hover:shadow-[0_15px_30px_rgba(168,85,247,0.35)]',
      variant: 'lift',
    },
    {
      id: 11,
      title: 'React.js & Frontend Architecture Certificate',
      certImage: null,
      icon: 'fa-brands fa-react',
      iconColor: 'text-cyan-400',
      bgGradient: 'from-cyan-950/90 via-teal-900/50 to-slate-950',
      glowColor: 'hover:border-cyan-500/70 hover:shadow-[0_15px_30px_rgba(6,182,212,0.35)]',
      variant: 'twist',
    },
  ];

  return (
    <section id="certifications" className="py-24 max-w-full mx-auto z-20 relative overflow-hidden">
      {/* HEADER WITH SCROLL REVEAL */}
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <ScrollReveal direction="left" duration={700} className="mb-12">
          <span className="text-[#a855f7] font-semibold text-sm tracking-wider uppercase inline-block mb-1">
            CERTIFICATIONS &amp; ACHIEVEMENTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f1f1f1]">
            My Licenses &amp; Certifications
          </h2>
          <p className="text-xs text-[#9ca3af] mt-1">
            Click on any certificate card below to view its official image preview.
          </p>
        </ScrollReveal>
      </div>

      {/* INFINITE MARQUEE ROW FOR ALL 10 CERTIFICATIONS */}
      <div className="relative w-full overflow-hidden py-4">
        
        {/* LEFT & RIGHT FADE OVERLAYS */}
        <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-36 bg-gradient-to-r from-[#0a0a0f] to-transparent z-20 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-36 bg-gradient-to-l from-[#0a0a0f] to-transparent z-20 pointer-events-none"></div>

        {/* MARQUEE TRACK (DUPLICATED FOR SEAMLESS 100% INFINITE LOOP) */}
        <div className="animate-marquee-track flex items-center gap-6">
          {[...certifications, ...certifications].map((cert, idx) => (
            <div key={`${cert.id}-${idx}`} className="w-64 sm:w-72 shrink-0">
              <TiltCard variant={cert.variant} maxTilt={14} className="h-full">
                <div className={`border border-white/10 rounded-2xl p-4 bg-white/[0.03] backdrop-blur-md overflow-hidden flex flex-col justify-between hover:border-[#a855f7]/60 transition-all duration-300 ${cert.glowColor} h-full preserve-3d group`}>
                  
                  {/* 1. CERTIFICATE IMAGE / BANNER SECTION (CLICK TO OPEN POPUP) */}
                  <div
                    onClick={() => setSelectedCert(cert)}
                    className={`h-36 bg-gradient-to-br ${cert.bgGradient} rounded-xl border border-white/10 flex items-center justify-center relative overflow-hidden preserve-3d p-2 group-hover:border-white/30 transition-all shadow-lg cursor-pointer group/banner`}
                    title="Click to view official certificate image"
                  >
                    {cert.certImage ? (
                      <img
                        src={cert.certImage}
                        alt={cert.title}
                        className="w-full h-full object-cover rounded-lg border border-white/10 group-hover/banner:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center translate-z-30 shadow-2xl group-hover/banner:scale-115 group-hover/banner:bg-white/25 transition-all duration-300">
                        <i className={`${cert.icon} text-2xl ${cert.iconColor} filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]`}></i>
                      </div>
                    )}

                    {/* OVERLAY VIEW BADGE ON HOVER */}
                    <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] opacity-0 group-hover/banner:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-white text-xs font-bold rounded-xl">
                      <i className="fa-solid fa-expand text-sm"></i> View Image
                    </div>
                    
                    {/* WATERMARK BADGE */}
                    <span className="absolute top-2 right-2 text-[0.6rem] font-extrabold text-white/80 bg-black/70 px-2 py-0.5 rounded-md tracking-widest uppercase font-mono border border-white/20 shadow-md">
                      #{cert.id}
                    </span>
                  </div>

                  {/* 2. CERTIFICATE TITLE SECTION */}
                  <div className="pt-3.5 pb-1 text-center flex-1 flex items-center justify-center preserve-3d">
                    <h3 className="text-xs sm:text-sm font-bold text-[#f1f1f1] group-hover:text-[#a855f7] transition-colors leading-snug line-clamp-2 translate-z-20">
                      {cert.title}
                    </h3>
                  </div>

                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>

      {/* CERTIFICATE IMAGE PREVIEW POPUP MODAL */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#0d0d16] border border-[#a855f7]/40 rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col max-h-[92vh] cursor-default"
          >
            
            {/* MODAL HEADER */}
            <div className={`p-6 ${selectedCert.bgGradient} border-b border-white/10 relative flex items-center justify-between text-white shrink-0`}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-xl border border-white/20 shadow-lg">
                  <i className={`${selectedCert.icon} ${selectedCert.iconColor}`}></i>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold">{selectedCert.title}</h3>
                  <span className="text-xs text-[#a855f7] font-mono">Official Certificate #{selectedCert.id}</span>
                </div>
              </div>

              {/* CLOSE BUTTON */}
              <button
                onClick={() => setSelectedCert(null)}
                className="w-10 h-10 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center text-lg transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* MODAL CERTIFICATE IMAGE PREVIEW DISPLAY */}
            <div className="p-4 sm:p-6 flex flex-col items-center justify-start space-y-4 overflow-y-auto flex-1 custom-modal-scrollbar">
              {selectedCert.certImage ? (
                <div className="w-full flex justify-center p-2 sm:p-3 rounded-2xl bg-black/50 border border-white/10 shadow-2xl">
                  <img
                    src={selectedCert.certImage}
                    alt={selectedCert.title}
                    className="max-h-[58vh] sm:max-h-[64vh] w-auto max-w-full object-contain rounded-xl border border-white/20 filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.9)]"
                  />
                </div>
              ) : (
                <div className={`w-full h-64 sm:h-80 bg-gradient-to-br ${selectedCert.bgGradient} rounded-2xl border-2 border-white/20 flex flex-col items-center justify-center relative p-6 shadow-2xl overflow-hidden group`}>
                  
                  {/* 3D CERTIFICATE EMBLEM PREVIEW */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white/10 border-2 border-white/30 backdrop-blur-md flex items-center justify-center shadow-2xl mb-4">
                    <i className={`${selectedCert.icon} text-5xl sm:text-6xl ${selectedCert.iconColor} filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]`}></i>
                  </div>

                  <h4 className="text-base sm:text-lg font-extrabold text-white text-center tracking-wide uppercase font-mono">
                    Official Certificate Preview
                  </h4>
                  <p className="text-xs text-white/70 font-mono mt-1">ID: CERT-2026-00{selectedCert.id}</p>

                  {/* WATERMARK EMBLEM */}
                  <div className="absolute -bottom-10 -right-10 text-9xl text-white/5 font-extrabold pointer-events-none select-none">
                    CERT
                  </div>
                </div>
              )}

              <p className="text-xs sm:text-sm text-[#9ca3af] text-center max-w-md">
                Verified certificate image preview for <span className="text-white font-semibold">{selectedCert.title}</span>.
              </p>
            </div>

            {/* MODAL FOOTER */}
            <div className="p-4 sm:p-5 border-t border-white/10 bg-black/40 flex items-center justify-between shrink-0">
              <span className="text-xs text-[#9ca3af] font-mono">Status: Verified &amp; Active</span>
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
