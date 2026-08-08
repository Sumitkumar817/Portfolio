import React from 'react';
import TiltCard from './TiltCard.jsx';
import ScrollReveal from './ScrollReveal.jsx';

export default function Testimonials() {
  const testimonials = [
    {
      stars: 5,
      text: '"Sumit is an amazing developer! His attention to detail and problem-solving skills are outstanding. Delivered our web app seamlessly."',
      author: 'Anjali Sharma',
      role: 'Product Manager, Tech Solutions Inc.',
      avatarLetter: 'A',
      avatarGradient: 'from-purple-500 to-indigo-600',
      variant: 'twist',
      glow: 'hover:shadow-[0_20px_40px_rgba(168,85,247,0.3)]',
      direction: 'left',
      delay: 0,
    },
    {
      stars: 5,
      text: '"He delivered high-quality work on time and was always open to feedback. Great experience working with him on frontend components!"',
      author: 'Rohit Verma',
      role: 'CEO, Web Creators',
      avatarLetter: 'R',
      avatarGradient: 'from-emerald-500 to-teal-600',
      variant: 'float',
      glow: 'hover:shadow-[0_20px_40px_rgba(16,185,129,0.3)]',
      direction: 'up',
      delay: 150,
    },
    {
      stars: 5,
      text: '"A dedicated developer with a passion for creating beautiful and functional digital solutions. Highly recommended for full stack projects."',
      author: 'Priya Nair',
      role: 'UI Designer, Digital Agency',
      avatarLetter: 'P',
      avatarGradient: 'from-amber-500 to-orange-600',
      variant: 'lift',
      glow: 'hover:shadow-[0_20px_40px_rgba(245,158,11,0.3)]',
      direction: 'right',
      delay: 300,
    },
  ];

  return (
    <section id="testimonials" className="py-24 px-6 md:px-16 max-w-7xl mx-auto z-20 relative">
      {/* HEADER */}
      <ScrollReveal direction="left" duration={700} className="mb-12">
        <span className="text-[#a855f7] font-semibold text-sm tracking-wider uppercase inline-block mb-1">
          TESTIMONIALS
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f1f1f1]">
          What people say about me
        </h2>
      </ScrollReveal>

      {/* 3D TESTIMONIAL CARDS GRID WITH SCROLL REVEAL */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 perspective-1200">
        {testimonials.map((t, idx) => (
          <ScrollReveal key={idx} direction={t.direction} delay={t.delay} duration={750} className="h-full">
            <TiltCard variant={t.variant} maxTilt={15} className="h-full">
              <div className={`border border-white/10 p-6 rounded-2xl bg-white/[0.03] backdrop-blur-md flex flex-col justify-between hover:border-[#a855f7]/60 hover:bg-white/[0.06] transition-all duration-300 ${t.glow} h-full preserve-3d group`}>
                <div>
                  {/* STARS */}
                  <div className="text-[#f59e0b] text-sm tracking-widest mb-4 translate-z-20 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]">
                    {'★'.repeat(t.stars)}
                  </div>
                  {/* TEXT */}
                  <p className="text-xs sm:text-sm text-[#9ca3af] italic leading-relaxed translate-z-10 group-hover:text-white transition-colors">
                    {t.text}
                  </p>
                </div>

                {/* AUTHOR */}
                <div className="flex items-center gap-3.5 mt-6 pt-4 border-t border-white/10 translate-z-30">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.avatarGradient} flex items-center justify-center font-bold text-white text-base shadow-lg border border-white/20 group-hover:scale-110 transition-transform`}>
                    {t.avatarLetter}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#f1f1f1]">{t.author}</h4>
                    <p className="text-xs text-[#9ca3af]">{t.role}</p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
