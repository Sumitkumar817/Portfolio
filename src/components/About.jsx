import React, { useState } from 'react';
import TiltCard from './TiltCard.jsx';
import ScrollReveal from './ScrollReveal.jsx';

export default function About() {
  const [activeTab, setActiveTab] = useState('work');

  const statCards = [
    { title: '6+', label: 'Featured Projects', variant: 'lift', glow: 'hover:shadow-[0_15px_30px_rgba(124,58,237,0.3)]', direction: 'left', delay: 0 },
    { title: '2', label: 'Hackathons Led', variant: 'twist', glow: 'hover:shadow-[0_15px_30px_rgba(168,85,247,0.3)]', direction: 'right', delay: 100 },
    { title: '2', label: 'Internships', variant: 'float', glow: 'hover:shadow-[0_15px_30px_rgba(99,102,241,0.3)]', direction: 'left', delay: 200 },
    { title: '9.1', label: 'B.Tech CGPA', variant: 'flip', glow: 'hover:shadow-[0_15px_30px_rgba(34,197,94,0.3)]', direction: 'right', delay: 300 },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-16 max-w-7xl mx-auto z-20 relative">
      <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16">

        {/* LEFT COLUMN */}
        <ScrollReveal direction="left" duration={800} className="flex-1 max-w-2xl">
          <span className="text-[#a855f7] font-semibold text-sm tracking-wider uppercase inline-block mb-1">
            ABOUT ME
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#f1f1f1] leading-tight">
            I turn <span className="text-[#a855f7]">ideas</span> into products people <span className="text-[#a855f7]">love.</span>
          </h2>

          <p className="mt-6 text-[#9ca3af] text-base sm:text-lg leading-relaxed">
            I'm a Full Stack Web Developer (MERN Stack) with experience building production-grade web applications, real-time tracking engines, and AI frontend interfaces. Web Developer Intern at Sanket Software Solutions, Project Management Intern at Gyaanshrot NGO, and Lead Organizer of LogicRush &amp; CodeVeda 2.0 hackathons.
          </p>

          <p className="mt-4 text-[#9ca3af] text-base leading-relaxed">
            Focused on building clean architectures, high-performance web systems, intuitive glassmorphic UIs, and automated developer workflows.
          </p>

          {/* STATS GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 perspective-1000">
            {statCards.map((stat, idx) => (
              <ScrollReveal key={idx} direction={stat.direction} delay={stat.delay} duration={600} className="h-full">
                <TiltCard variant={stat.variant} maxTilt={16} className="h-full">
                  <div className={`border border-white/10 p-5 rounded-2xl bg-white/[0.03] backdrop-blur-md hover:border-[#a855f7]/60 hover:bg-white/[0.06] transition-all duration-300 ${stat.glow} h-full flex flex-col justify-center`}>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#f1f1f1] translate-z-20">{stat.title}</h3>
                    <span className="text-xs text-[#9ca3af] mt-1 block translate-z-10 font-medium">{stat.label}</span>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA BUTTONS */}
          <div className="flex items-center gap-4 mt-8 flex-wrap">
            <a
              href="https://www.linkedin.com/in/sumit-kumar2s205ksk/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-[#7c3aed] to-[#a855f7] hover:from-[#a855f7] hover:to-[#7c3aed] text-white font-semibold text-sm rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-[#7c3aed]/30 cursor-pointer"
            >
              <i className="fa-brands fa-linkedin text-base"></i> View LinkedIn Profile
            </a>
            <a
              href="https://drive.google.com/file/d/13CUQ3ofWb7deoGt_apYFFd7ANIFyfpUv/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/20 hover:border-[#a855f7] bg-white/[0.03] hover:bg-[#7c3aed]/10 text-white font-semibold text-sm rounded-xl transition-all duration-300 cursor-pointer"
            >
              <i className="fa-solid fa-file-arrow-down text-[#a855f7] text-sm"></i> Download Resume
            </a>
            <a
              href="#skills"
              className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/20 hover:border-[#a855f7] bg-white/[0.03] hover:bg-[#7c3aed]/10 text-white font-semibold text-sm rounded-xl transition-all duration-300 cursor-pointer"
            >
              Explore Skills <i className="fa-solid fa-arrow-right text-xs"></i>
            </a>
          </div>
        </ScrollReveal>

        {/* RIGHT COLUMN (3D TAB PANEL CONTAINER) */}
        <ScrollReveal direction="right" duration={800} delay={200} className="w-full lg:w-[500px] perspective-1000 self-start">
          <TiltCard variant="lift" maxTilt={10} className="w-full">
            <div className="border border-white/10 rounded-3xl bg-white/[0.03] backdrop-blur-md overflow-hidden shadow-2xl preserve-3d">

              {/* TABS HEADER */}
              <div className="flex border-b border-white/10 bg-black/30">
                <button
                  onClick={() => setActiveTab('work')}
                  className={`flex-1 py-3.5 px-3 text-center text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${activeTab === 'work'
                      ? 'text-white border-b-2 border-[#a855f7] bg-white/[0.04]'
                      : 'text-[#9ca3af] hover:text-white'
                    }`}
                >
                  <i className="fa-solid fa-briefcase text-xs"></i>
                  What I Do
                </button>
                <button
                  onClick={() => setActiveTab('education')}
                  className={`flex-1 py-3.5 px-3 text-center text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${activeTab === 'education'
                      ? 'text-white border-b-2 border-[#a855f7] bg-white/[0.04]'
                      : 'text-[#9ca3af] hover:text-white'
                    }`}
                >
                  <i className="fa-solid fa-graduation-cap text-xs"></i>
                  Education
                </button>
                <button
                  onClick={() => setActiveTab('certs')}
                  className={`flex-1 py-3.5 px-3 text-center text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer ${activeTab === 'certs'
                      ? 'text-white border-b-2 border-[#a855f7] bg-white/[0.04]'
                      : 'text-[#9ca3af] hover:text-white'
                    }`}
                >
                  <i className="fa-solid fa-[#a855f7] fa-award text-xs"></i>
                  Leadership
                </button>
              </div>

              {/* TAB CONTENT 1: WHAT I DO */}
              {activeTab === 'work' && (
                <div className="p-6 space-y-5 animate-fadeIn preserve-3d">

                  <div className="flex items-start gap-4 hover:translate-x-1.5 transition-transform group">
                    <div className="w-11 h-11 rounded-2xl border border-[#a855f7]/30 bg-[#7c3aed]/10 flex items-center justify-center text-[#a855f7] text-base shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-layer-group"></i>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#f1f1f1] group-hover:text-[#a855f7] transition-colors">MERN Stack Development</h3>
                      <p className="text-xs text-[#9ca3af] mt-0.5 leading-relaxed">
                        Building full-stack web applications with React, Node.js, Express, and MongoDB REST APIs.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 hover:translate-x-1.5 transition-transform group">
                    <div className="w-11 h-11 rounded-2xl border border-[#a855f7]/30 bg-[#7c3aed]/10 flex items-center justify-center text-[#a855f7] text-base shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-pen-ruler"></i>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#f1f1f1] group-hover:text-[#a855f7] transition-colors">UI/UX &amp; 3D Design</h3>
                      <p className="text-xs text-[#9ca3af] mt-0.5 leading-relaxed">
                        Crafting modern glassmorphic layouts, 3D Canvas geometries, micro-animations, and Tailwind styles.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 hover:translate-x-1.5 transition-transform group">
                    <div className="w-11 h-11 rounded-2xl border border-[#a855f7]/30 bg-[#7c3aed]/10 flex items-center justify-center text-[#a855f7] text-base shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-brain"></i>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#f1f1f1] group-hover:text-[#a855f7] transition-colors">Problem Solving</h3>
                      <p className="text-xs text-[#9ca3af] mt-0.5 leading-relaxed">
                        Solving technical algorithmic challenges and designing efficient database &amp; API architectures.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 hover:translate-x-1.5 transition-transform group">
                    <div className="w-11 h-11 rounded-2xl border border-[#a855f7]/30 bg-[#7c3aed]/10 flex items-center justify-center text-[#a855f7] text-base shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                      <i className="fa-solid fa-robot"></i>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#f1f1f1] group-hover:text-[#a855f7] transition-colors">Learning Automation</h3>
                      <p className="text-xs text-[#9ca3af] mt-0.5 leading-relaxed">
                        Integrating AI assistance tools (AntiGravity, Claude, Copilot) and workflow automation scripts.
                      </p>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB CONTENT 2: EDUCATION */}
              {activeTab === 'education' && (
                <div className="p-6 space-y-6 animate-fadeIn preserve-3d">

                  <div className="flex items-start gap-3 relative pl-2 border-l-2 border-[#a855f7]/50 ml-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#a855f7] absolute -left-[8px] top-1.5 shadow-[0_0_10px_#a855f7]"></div>
                    <div className="ml-4">
                      <span className="text-[0.7rem] font-bold text-[#a855f7] uppercase tracking-wider">2024 - Present</span>
                      <h3 className="text-sm sm:text-base font-bold text-[#f1f1f1] mt-0.5">B.Tech – Information Technology</h3>
                      <p className="text-xs text-[#9ca3af] mt-0.5">Dr. Akhilesh Das Gupta Institute of Technology &amp; Management (ADGITM), GGSIPU — Delhi</p>
                      <span className="inline-block text-xs font-bold text-[#22c55e] bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full mt-1.5">
                        CGPA: 9.1 / 10
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 relative pl-2 border-l-2 border-[#a855f7]/50 ml-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#a855f7] absolute -left-[8px] top-1.5 shadow-[0_0_10px_#a855f7]"></div>
                    <div className="ml-4">
                      <span className="text-[0.7rem] font-bold text-[#9ca3af] uppercase tracking-wider">2023</span>
                      <h3 className="text-sm font-bold text-[#f1f1f1] mt-0.5">Class XII – CBSE</h3>
                      <p className="text-xs text-[#9ca3af] mt-0.5">Govt. Boys Sr. Sec. School No. 3, Delhi</p>
                      <span className="inline-block text-xs font-semibold text-[#a855f7] bg-[#7c3aed]/10 border border-[#a855f7]/30 px-2.5 py-0.5 rounded-full mt-1.5">
                        81.33%
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 relative pl-2 border-l-2 border-[#a855f7]/50 ml-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#a855f7] absolute -left-[8px] top-1.5 shadow-[0_0_10px_#a855f7]"></div>
                    <div className="ml-4">
                      <span className="text-[0.7rem] font-bold text-[#9ca3af] uppercase tracking-wider">2021</span>
                      <h3 className="text-sm font-bold text-[#f1f1f1] mt-0.5">Class X – CBSE</h3>
                      <p className="text-xs text-[#9ca3af] mt-0.5">Govt. Boys Sr. Sec. School No. 3, Delhi</p>
                      <span className="inline-block text-xs font-semibold text-[#a855f7] bg-[#7c3aed]/10 border border-[#a855f7]/30 px-2.5 py-0.5 rounded-full mt-1.5">
                        83.33%
                      </span>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB CONTENT 3: LEADERSHIP & ACHIEVEMENTS */}
              {activeTab === 'certs' && (
                <div className="p-6 space-y-4 animate-fadeIn preserve-3d">

                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#a855f7]/40 transition-colors">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#f1f1f1]">Project Management Intern</h4>
                      <span className="text-[0.7rem] font-bold text-cyan-400 bg-cyan-500/15 border border-cyan-500/40 px-2.5 py-0.5 rounded-full">
                        Gyaanshrot NGO
                      </span>
                    </div>
                    <p className="text-xs text-[#9ca3af] mt-1.5 leading-relaxed">
                      Project Management Intern at Gyaanshrot NGO managing initiative planning, team workflows, and community programs.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-emerald-500/40 transition-colors">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#f1f1f1]">Web Developer Intern</h4>
                      <span className="text-[0.7rem] font-bold text-[#22c55e] bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
                        Sanekt Software Solutions
                      </span>
                    </div>
                    <p className="text-xs text-[#9ca3af] mt-1.5 leading-relaxed">
                      Official Web Developer Intern offer at Sanekt Software Solutions handling UI design, WordPress (WP), HTML web development, and SEO optimization.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#a855f7]/40 transition-colors">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#f1f1f1]">Hackathon Lead Organizer</h4>
                      <span className="text-[0.7rem] font-bold text-[#a855f7] bg-[#7c3aed]/15 border border-[#a855f7]/40 px-2.5 py-0.5 rounded-full">
                        LogicRush &amp; CodeVeda 2.0
                      </span>
                    </div>
                    <p className="text-xs text-[#9ca3af] mt-1.5 leading-relaxed">
                      Lead organizer of 2 major hackathons managing event logistics, problem statement design, code evaluation, and mentoring.
                    </p>
                  </div>

                </div>
              )}

            </div>
          </TiltCard>
        </ScrollReveal>

      </div>
    </section>
  );
}
