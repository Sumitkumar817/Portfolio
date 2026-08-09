import React from 'react';
import TiltCard from './TiltCard.jsx';
import ScrollReveal from './ScrollReveal.jsx';

export default function Experience() {
  const experiences = [
    {
      role: 'Web Developer Intern',
      company: 'Sanekt Software Solutions (Delhi)',
      badge: 'Internship Offer',
      badgeColor: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400',
      description: 'Web Developer Intern at Sanekt Software Solutions. Responsible for UI design, WordPress (WP), HTML5 web page development, web application engineering, and SEO lead optimization.',
      skills: ['UI/UX Design', 'WordPress', 'HTML5 & CSS3', 'JavaScript', 'SEO Optimization'],
      direction: 'left',
    },
    {
      role: 'Project Management Intern',
      company: 'Gyaanshrot NGO',
      badge: 'Internship Certificate',
      badgeColor: 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400',
      description: 'Served as Project Management Intern at Gyaanshrot NGO. Oversaw initiative planning, cross-functional team coordination, community project timelines, and operational workflow execution for social impact programs.',
      skills: ['Project Management', 'Team Leadership', 'Agile Operations', 'Resource Planning', 'Community Outreach'],
      direction: 'right',
    },
    {
      role: 'Hackathon Organizer & Event Lead',
      company: 'LogicRush & CodeVeda 2.0 Hackathons',
      badge: 'Hackathon Lead',
      badgeColor: 'bg-[#7c3aed]/15 border-[#a855f7]/40 text-[#a855f7]',
      description: 'Successfully organized and managed 2 major technical hackathons — LogicRush and CodeVeda 2.0. Led event logistics, problem statement curation, technical mentoring for participants, platform setups, and project evaluation.',
      skills: ['Event Management', 'Problem Solving', 'Technical Leadership', 'Mentoring'],
      direction: 'left',
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-16 max-w-7xl mx-auto z-20 relative">
      {/* HEADER */}
      <ScrollReveal direction="left" duration={700} className="mb-12">
        <span className="text-[#a855f7] font-semibold text-sm tracking-wider uppercase inline-block mb-1">
          EXPERIENCE &amp; LEADERSHIP
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f1f1f1]">
          My professional journey
        </h2>
      </ScrollReveal>

      {/* 3D TIMELINE CARDS WITH ALTERNATING SCROLL REVEAL */}
      <div className="space-y-8 relative border-l-2 border-[#a855f7]/30 ml-4 pl-6 sm:pl-8 perspective-1000">
        {experiences.map((exp, idx) => (
          <ScrollReveal key={idx} direction={exp.direction} delay={idx * 150} duration={700} className="relative">
            {/* 3D PULSING NODE */}
            <div className="w-5 h-5 rounded-full bg-[#a855f7] border-4 border-[#0a0a0f] absolute -left-[35px] sm:-left-[43px] top-6 shadow-[0_0_15px_#a855f7] z-20 animate-pulse"></div>

            <TiltCard maxTilt={10}>
              <div className="border border-white/10 p-6 sm:p-7 rounded-2xl bg-white/[0.03] backdrop-blur-md hover:border-[#a855f7]/60 hover:bg-white/[0.05] transition-all duration-300 shadow-xl preserve-3d group">
                
                {/* CARD HEADER WITH TYPE BADGE */}
                <div className="flex items-center justify-end gap-3 flex-wrap translate-z-10">
                  <span className={`text-[0.7rem] font-bold px-3 py-1 rounded-full border ${exp.badgeColor} ml-auto`}>
                    {exp.badge}
                  </span>
                </div>

                {/* ROLE & COMPANY */}
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#f1f1f1] mt-2 group-hover:text-[#a855f7] transition-colors translate-z-20">
                  {exp.role}
                </h3>
                <h4 className="text-sm font-semibold text-[#9ca3af] mt-1 flex items-center gap-2 translate-z-10">
                  <i className="fa-solid fa-building text-xs text-[#a855f7]"></i> {exp.company}
                </h4>

                {/* DESCRIPTION */}
                <p className="text-xs sm:text-sm text-[#9ca3af] mt-3.5 leading-relaxed translate-z-10">
                  {exp.description}
                </p>

                {/* SKILLS / TAGS */}
                <div className="flex flex-wrap gap-2 mt-5 translate-z-20">
                  {exp.skills.map((sTag, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[0.7rem] font-semibold text-[#f1f1f1] bg-white/5 border border-white/10 px-2.5 py-1 rounded-md"
                    >
                      {sTag}
                    </span>
                  ))}
                </div>

              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
