import React from 'react';
import TiltCard from './TiltCard.jsx';
import ScrollReveal from './ScrollReveal.jsx';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: 'fa-solid fa-code',
      color: 'text-[#6366f1]',
      bgColor: 'bg-[#6366f1]/10',
      borderColor: 'border-[#6366f1]/40',
      skills: ['HTML5 & CSS3', 'JavaScript', 'React', 'Tailwind CSS'],
      variant: 'lift',
      glowColor: 'hover:shadow-[0_20px_40px_rgba(99,102,241,0.25)]',
      direction: 'left',
      delay: 0,
    },
    {
      title: 'Backend & CS',
      icon: 'fa-solid fa-server',
      color: 'text-[#10b981]',
      bgColor: 'bg-[#10b981]/10',
      borderColor: 'border-[#10b981]/40',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'Authentication', 'DSA'],
      variant: 'twist',
      glowColor: 'hover:shadow-[0_20px_40px_rgba(16,185,129,0.25)]',
      direction: 'right',
      delay: 150,
    },
    {
      title: 'Tools & IDE',
      icon: 'fa-solid fa-wrench',
      color: 'text-[#f59e0b]',
      bgColor: 'bg-[#f59e0b]/10',
      borderColor: 'border-[#f59e0b]/40',
      skills: ['Git', 'GitHub', 'VS Code (VSC)', 'Postman', 'Vercel / Netlify'],
      variant: 'float',
      glowColor: 'hover:shadow-[0_20px_40px_rgba(245,158,11,0.25)]',
      direction: 'left',
      delay: 300,
    },
    {
      title: 'AI & Editors',
      icon: 'fa-solid fa-robot',
      color: 'text-[#a855f7]',
      bgColor: 'bg-[#a855f7]/10',
      borderColor: 'border-[#a855f7]/40',
      skills: ['Antigravity', 'Claude AI', 'GenSpark AI', 'GitHub Copilot'],
      variant: 'flip',
      glowColor: 'hover:shadow-[0_20px_40px_rgba(168,85,247,0.25)]',
      direction: 'right',
      delay: 450,
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-16 max-w-7xl mx-auto z-20 relative">
      {/* SECTION HEADER WITH SCROLL REVEAL */}
      <ScrollReveal direction="left" duration={700} className="mb-12">
        <span className="text-[#a855f7] font-semibold text-sm tracking-wider uppercase inline-block mb-1">
          MY SKILLS
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f1f1f1]">
          Technologies &amp; Tools I work with
        </h2>
      </ScrollReveal>

      {/* SKILLS CARDS GRID WITH ALTERNATING LEFT/RIGHT SCROLL REVEAL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1200">
        {skillCategories.map((cat, idx) => (
          <ScrollReveal key={idx} direction={cat.direction} delay={cat.delay} duration={700} className="h-full">
            <TiltCard variant={cat.variant} maxTilt={18} className="h-full">
              <div className={`border border-white/10 p-6 rounded-2xl bg-white/[0.03] backdrop-blur-md hover:border-[#a855f7]/60 hover:bg-white/[0.06] transition-all duration-300 ${cat.glowColor} h-full flex flex-col justify-between preserve-3d group`}>
                
                <div>
                  {/* CARD HEADER */}
                  <div className="flex items-center gap-3.5 mb-6 translate-z-30">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${cat.bgColor} ${cat.color} ${cat.borderColor} border shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                      <i className={cat.icon}></i>
                    </div>
                    <h3 className="text-xl font-bold text-[#f1f1f1] group-hover:text-[#a855f7] transition-colors">
                      {cat.title}
                    </h3>
                  </div>

                  {/* SKILLS LIST */}
                  <ul className="space-y-3">
                    {cat.skills.map((skill, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-center text-xs sm:text-sm text-[#9ca3af] hover:text-white transition-all duration-200"
                        style={{ transform: `translateZ(${(sIdx + 1) * 6}px)` }}
                      >
                        <span className="w-2 h-2 rounded-full bg-[#a855f7] mr-3 shadow-[0_0_8px_#a855f7]"></span>
                        <span className="font-medium group-hover:translate-x-1 transition-transform inline-block">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* BOTTOM ACCENT BAR */}
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#a855f7]/50 to-transparent mt-6 rounded-full translate-z-10"></div>

              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
