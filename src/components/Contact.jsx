import React, { useState } from 'react';
import TiltCard from './TiltCard.jsx';
import ScrollReveal from './ScrollReveal.jsx';

export default function Contact({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      onShowToast('Please fill in all fields before sending.');
      return;
    }
    onShowToast('Message sent successfully! 🎉');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-16 max-w-7xl mx-auto z-20 relative">
      {/* HEADER WITH SCROLL REVEAL */}
      <ScrollReveal direction="left" duration={700} className="mb-12">
        <span className="text-[#a855f7] font-semibold text-sm tracking-wider uppercase inline-block mb-1">
          GET IN TOUCH
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f1f1f1]">
          Let's build something amazing together!
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 perspective-1200">
        
        {/* 3D FORM CARD (SCROLL SLIDE IN FROM LEFT) */}
        <ScrollReveal direction="left" duration={800} className="lg:col-span-2">
          <TiltCard maxTilt={8} className="h-full">
            <div className="border border-white/10 p-6 sm:p-8 rounded-3xl bg-white/[0.03] backdrop-blur-md shadow-2xl preserve-3d h-full">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="translate-z-20">
                    <label className="block text-xs font-semibold text-[#9ca3af] uppercase tracking-wider mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Sumit Kumar"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-[#f1f1f1] placeholder-gray-500 focus:outline-none focus:border-[#a855f7] focus:bg-white/[0.07] transition-all duration-300"
                    />
                  </div>

                  <div className="translate-z-20">
                    <label className="block text-xs font-semibold text-[#9ca3af] uppercase tracking-wider mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="sumit@example.com"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-[#f1f1f1] placeholder-gray-500 focus:outline-none focus:border-[#a855f7] focus:bg-white/[0.07] transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="translate-z-20">
                  <label className="block text-xs font-semibold text-[#9ca3af] uppercase tracking-wider mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Sumit, I'd like to discuss a project..."
                    className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-[#f1f1f1] placeholder-gray-500 focus:outline-none focus:border-[#a855f7] focus:bg-white/[0.07] transition-all duration-300 resize-none"
                  ></textarea>
                </div>

                <div className="translate-z-30">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#7c3aed] to-[#a855f7] hover:from-[#a855f7] hover:to-[#7c3aed] text-white font-semibold text-sm rounded-xl transition-all duration-300 shadow-[0_10px_25px_rgba(124,58,237,0.4)] hover:shadow-[0_15px_35px_rgba(168,85,247,0.6)] hover:-translate-y-1 cursor-pointer"
                  >
                    Send Message <i className="fa-regular fa-paper-plane text-xs"></i>
                  </button>
                </div>
              </form>
            </div>
          </TiltCard>
        </ScrollReveal>

        {/* 3D CONTACT INFO CARDS (SCROLL SLIDE IN FROM RIGHT) */}
        <ScrollReveal direction="right" duration={800} delay={200} className="space-y-6">
          <TiltCard maxTilt={12}>
            <div className="border border-white/10 p-6 rounded-3xl bg-white/[0.03] backdrop-blur-md space-y-6 shadow-xl preserve-3d">
              
              <div className="flex items-center gap-4 translate-z-20">
                <div className="w-12 h-12 rounded-2xl border border-[#a855f7]/30 bg-[#7c3aed]/10 flex items-center justify-center text-[#a855f7] text-lg shrink-0 shadow-inner">
                  <i className="fa-regular fa-envelope"></i>
                </div>
                <div>
                  <span className="text-xs text-[#9ca3af] font-medium block">Email</span>
                  <a href="mailto:sumitkumar12701@gmail.com" className="text-sm font-semibold text-[#f1f1f1] hover:text-[#a855f7] transition-colors">
                    sumitkumar12701@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 translate-z-20">
                <div className="w-12 h-12 rounded-2xl border border-[#a855f7]/30 bg-[#7c3aed]/10 flex items-center justify-center text-[#a855f7] text-lg shrink-0 shadow-inner">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <span className="text-xs text-[#9ca3af] font-medium block">Phone</span>
                  <span className="text-sm font-semibold text-[#f1f1f1]">
                    +91 12345 67890
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 translate-z-20">
                <div className="w-12 h-12 rounded-2xl border border-[#a855f7]/30 bg-[#7c3aed]/10 flex items-center justify-center text-[#a855f7] text-lg shrink-0 shadow-inner">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <span className="text-xs text-[#9ca3af] font-medium block">Location</span>
                  <span className="text-sm font-semibold text-[#f1f1f1]">
                    Delhi, India
                  </span>
                </div>
              </div>

            </div>
          </TiltCard>

          {/* SOCIAL CONNECT CARD */}
          <TiltCard maxTilt={12}>
            <div className="border border-white/10 p-6 rounded-3xl bg-white/[0.03] backdrop-blur-md shadow-xl preserve-3d">
              <h4 className="text-base font-bold text-[#f1f1f1] translate-z-20">Let's connect</h4>
              <p className="text-xs text-[#9ca3af] mt-1 translate-z-10">
                Feel free to reach out through any of these platforms.
              </p>

              <div className="flex items-center gap-3 mt-4 translate-z-30">
                <a
                  href="https://github.com/Sumitkumar817"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] text-[#9ca3af] hover:text-[#a855f7] hover:border-[#a855f7] flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:rotate-6 shadow-md"
                >
                  <i className="fa-brands fa-github text-base"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/sumit-kumar2s205ksk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] text-[#9ca3af] hover:text-[#a855f7] hover:border-[#a855f7] flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:-rotate-6 shadow-md"
                >
                  <i className="fa-brands fa-linkedin-in text-base"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] text-[#9ca3af] hover:text-[#a855f7] hover:border-[#a855f7] flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:rotate-6 shadow-md"
                >
                  <i className="fa-brands fa-twitter text-base"></i>
                </a>
                <a
                  href="mailto:sumitkumar12701@gmail.com"
                  className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] text-[#9ca3af] hover:text-[#a855f7] hover:border-[#a855f7] flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:-rotate-6 shadow-md"
                >
                  <i className="fa-regular fa-envelope text-base"></i>
                </a>
              </div>
            </div>
          </TiltCard>
        </ScrollReveal>

      </div>
    </section>
  );
}
