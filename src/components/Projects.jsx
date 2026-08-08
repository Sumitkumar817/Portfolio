import React, { useState, useEffect } from 'react';
import TiltCard from './TiltCard.jsx';
import ScrollReveal from './ScrollReveal.jsx';
import ecoAiLogo from '../img/ecoailogo.jpeg';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Lock background body scroll when modal popup is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const projects = [
    {
      id: 'mern-cms',
      title: 'MERN Content Management System (CMS)',
      shortDescription: 'A full-stack Content Management System (CMS) built with React, Node.js, Express, MongoDB, role-based JWT auth, and asset pipelines.',
      myRole: 'Full Stack Developer — Engineered the complete MERN stack architecture, JWT authentication middleware, content schema builder, and admin UI dashboard.',
      logoImage: null,
      fullDescription: 'A modern full-stack Content Management System (CMS) designed for content creation and distribution. Features a React SPA administrative dashboard, Node.js + Express REST API endpoints, MongoDB document schemas, role-based access control (RBAC), JWT authentication, and media asset management.',
      architecture: [
        { step: 'React SPA Dashboard', desc: 'Content Creation & Admin Interface' },
        { step: 'Express REST API', desc: 'Headless API Endpoints & Middleware' },
        { step: 'JWT Auth & RBAC', desc: 'Role-Based Access Control System' },
        { step: 'MongoDB Database', desc: 'Dynamic Content Schemas & Storage' },
      ],
      features: [
        'Dynamic content schema builder & rich text editing',
        'Role-based access control (Admin, Editor, Author roles)',
        'JWT user authentication & session token management',
        'RESTful headless API endpoints for multi-channel content distribution',
        'Media upload & asset management pipeline',
      ],
      structure: [
        'client/ — React SPA Admin Dashboard',
        'server/ — Node.js, Express, MongoDB REST API & Auth',
      ],
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Headless CMS'],
      icon: 'fa-solid fa-cubes',
      demoUrl: '#',
      githubUrl: 'https://github.com/Sumitkumar817/php.git',
      bgGradient: 'from-indigo-950/80 via-purple-900/50 to-slate-950/90',
      variant: 'lift',
      glowColor: 'hover:shadow-[0_25px_50px_rgba(124,58,237,0.35)]',
      direction: 'left',
      delay: 0,
      bannerColor: 'bg-gradient-to-r from-indigo-700 via-purple-700 to-slate-900',
    },
    {
      id: 'eco-ai',
      title: 'Eco AI — Waste Management Platform',
      shortDescription: 'AI-powered waste management platform with YOLOv8 object detection, Google Gemini AI, and a React + Vite dashboard. I created the complete UI part of the website.',
      myRole: 'Frontend Lead UI/UX Developer — Designed & built the entire React + Vite + Tailwind CSS user interface.',
      logoImage: ecoAiLogo,
      fullDescription: 'Eco AI is an intelligent waste management platform combining computer vision and generative AI. It features a React + Vite frontend communicating via Axios API to a Python FastAPI backend powered by YOLOv8 for automated waste classification, Google Gemini API for smart recycling recommendations, and MongoDB Atlas for real-time dashboard analytics.',
      architecture: [
        { step: 'React Frontend', desc: 'Vite + Tailwind CSS User Interface' },
        { step: 'Axios API', desc: 'Asynchronous HTTP Client' },
        { step: 'FastAPI + Uvicorn', desc: 'Python High-Performance Backend' },
        { step: 'YOLOv8 Model', desc: 'Computer Vision Waste Classification' },
        { step: 'Google Gemini API', desc: 'Generative AI Insights & Analysis' },
        { step: 'MongoDB Atlas', desc: 'Cloud Data Storage & Analytics' },
        { step: 'React Dashboard', desc: 'Real-Time Telemetry & Monitoring' },
      ],
      features: [
        'Created complete UI/UX interface from scratch using React, Vite & Tailwind CSS',
        'YOLOv8 AI Waste Detection & real-time classification dashboard',
        'Google Gemini AI integration for eco-friendly recycling recommendations',
        'FastAPI + Axios API pipeline with real-time telemetry metrics',
        'Clean responsive dark mode with glassmorphic cards and micro-animations',
      ],
      structure: [
        'Eco_Ai/ — React + Vite + Tailwind CSS Frontend',
        'Waste-management-backend/ — Python FastAPI Backend',
      ],
      tags: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'Python', 'YOLOv8', 'Google Gemini', 'MongoDB'],
      icon: 'fa-solid fa-leaf',
      demoUrl: '#',
      githubUrl: 'https://github.com/subhankarsaha9818-wq/Eco_Ai_2.git',
      bgGradient: 'from-emerald-950/80 via-teal-900/50 to-slate-950/90',
      variant: 'twist',
      glowColor: 'hover:shadow-[0_25px_50px_rgba(16,185,129,0.35)]',
      direction: 'up',
      delay: 100,
      bannerColor: 'bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900',
    },
    {
      id: 'dhruv-tara',
      title: 'DhruvTara — Women Safety Platform',
      shortDescription: 'A real-time emergency & Women Safety web platform. Developed the complete backend server, SOS trigger APIs, and authentication system.',
      myRole: 'Backend Developer — Engineered the backend server architecture, Express REST APIs, JWT authentication, and emergency alert services.',
      logoImage: null,
      fullDescription: 'DhruvTara is a dedicated Women Safety application providing real-time SOS emergency alerts, location tracking, and rapid response notification triggers. I was responsible for developing the entire backend ecosystem, including Node.js REST API middleware, MongoDB schemas, JWT authentication, and high-reliability emergency alert routing.',
      architecture: [
        { step: 'React / Next.js Client', desc: 'SOS Trigger & Live Location Tracker' },
        { step: 'Node.js & Express API', desc: 'High-Availability Backend Service' },
        { step: 'JWT Authentication', desc: 'Secure Token Auth & User Management' },
        { step: 'SOS Alert Engine', desc: 'Emergency Dispatch & Contact Triggering' },
        { step: 'MongoDB Database', desc: 'User Safety Logs & Contacts Storage' },
        { step: 'Vercel Cloud Deployment', desc: 'Live Production Web App Hosting' },
      ],
      features: [
        'Engineered high-performance Node.js & Express backend architecture',
        'Implemented JWT authentication & secure user profile data protection',
        'Developed real-time SOS alert triggering and contact notification APIs',
        'Designed database schemas in MongoDB for emergency logs & user safety zones',
        'Deployed production live web application on Vercel platform',
      ],
      tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'REST API', 'Vercel'],
      icon: 'fa-solid fa-shield-halved',
      demoUrl: 'https://dhruv-tara.vercel.app/',
      githubUrl: 'https://github.com/Parishkriti1009/DhruvTara-.git',
      bgGradient: 'from-pink-950/80 via-purple-900/50 to-slate-950/90',
      variant: 'float',
      glowColor: 'hover:shadow-[0_25px_50px_rgba(236,72,153,0.35)]',
      direction: 'right',
      delay: 200,
      bannerColor: 'bg-gradient-to-r from-pink-700 via-purple-700 to-slate-900',
    },
    {
      id: 'live-location-app',
      title: 'Live Location Sharing App',
      shortDescription: 'A real-time live location sharing web application built using Node.js, Express, Socket.IO, and Leaflet.js with interactive map tracking.',
      myRole: 'Full Stack Developer — Developed real-time Socket.IO communication, Leaflet.js map tracking, Express server, and location sharing interface.',
      logoImage: null,
      fullDescription: 'A real-time live location sharing web application built using Node.js, Express, Socket.IO, and Leaflet.js. Users can generate a unique shareable link and allow others to track their live GPS location updates seamlessly on an interactive OpenStreetMap layer.',
      architecture: [
        { step: 'Browser Geolocation API', desc: 'Real-Time Device GPS Stream' },
        { step: 'Socket.IO Engine', desc: 'Bidirectional WebSocket Telemetry' },
        { step: 'Node.js & Express', desc: 'HTTP & WebSocket Event Server' },
        { step: 'Leaflet.js + OSM', desc: 'Interactive OpenStreetMap Renderer' },
      ],
      features: [
        'Real-time location tracking using browser geolocation API',
        'Unique shareable room link generator for live tracking',
        'Interactive map powered by Leaflet.js & OpenStreetMap',
        'Live bidirectional updates using Socket.IO WebSockets',
        'Multi-user concurrent tracking in shared location room',
      ],
      structure: [
        'public/ (css/style.css, js/script.js)',
        'views/index.ejs — Main Map Interface View',
        'app.js & package.json — Express & Socket.IO Server',
      ],
      tags: ['Node.js', 'Express.js', 'Socket.IO', 'Leaflet.js', 'JavaScript'],
      icon: 'fa-solid fa-map-location-dot',
      demoUrl: '#',
      githubUrl: 'https://github.com/Sumitkumar817',
      bgGradient: 'from-teal-950/80 via-emerald-900/50 to-slate-950/90',
      variant: 'lift',
      glowColor: 'hover:shadow-[0_25px_50px_rgba(20,184,166,0.35)]',
      direction: 'left',
      delay: 300,
      bannerColor: 'bg-gradient-to-r from-teal-700 via-emerald-700 to-slate-900',
    },
    {
      id: 'todo-notes-app',
      title: 'Todo Notes App',
      shortDescription: 'Interactive Task & Notes Web App with full CRUD functionality (Create, Read, Update, Delete) and local storage persistence.',
      myRole: 'Full Stack / Frontend Developer — Engineered the task management UI, state reducer, and CRUD action handlers.',
      logoImage: null,
      fullDescription: 'An intuitive task and notes management application built for personal productivity. Enables users to seamlessly create new tasks, edit task details and completion status, filter active/completed items, and delete completed notes with instant LocalStorage data persistence.',
      architecture: [
        { step: 'React State Engine', desc: 'Task CRUD Reducer & Dispatcher' },
        { step: 'Task Input & Edit UI', desc: 'Interactive Inline Updating' },
        { step: 'LocalStorage Sync', desc: 'Browser Data Persistence' },
      ],
      features: [
        'Create new task items with category tags & priority',
        'Read & filter tasks by Active, Completed, or Category views',
        'Inline task updating & title editing',
        'Delete task items with single-click confirmation',
        'LocalStorage integration for instant data persistence',
      ],
      structure: [
        'src/components/TodoList.jsx — Task List Manager',
        'src/components/TaskForm.jsx — Add & Edit Modal',
      ],
      tags: ['React', 'JavaScript', 'CRUD Operations', 'Tailwind CSS', 'LocalStorage'],
      icon: 'fa-solid fa-list-check',
      demoUrl: '#',
      githubUrl: 'https://github.com/Sumitkumar817',
      bgGradient: 'from-blue-950/80 via-indigo-900/50 to-slate-950/90',
      variant: 'flip',
      glowColor: 'hover:shadow-[0_25px_50px_rgba(59,130,246,0.35)]',
      direction: 'up',
      delay: 400,
      bannerColor: 'bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900',
    },
    {
      id: 'personal-portfolio-v1',
      title: 'Personal Portfolio Website',
      shortDescription: 'My personal Developer Portfolio website showcasing my profile, education, skills, projects, certifications, strengths, and contact details.',
      myRole: 'Developer — Built the complete structure, layout sections, education tables, and profile content.',
      logoImage: null,
      fullDescription: 'This is my personal portfolio website presenting my profile, academic background, technical skills, project portfolio, certifications, strengths, and contact information in a clean, structured format hosted live on GitHub Pages.',
      architecture: [
        { step: 'HTML5 Structure', desc: 'Semantic Markup & Content Layout' },
        { step: 'Profile Sections', desc: 'Education, Skills, Certifications & Strengths' },
        { step: 'GitHub Pages', desc: 'Live Public Cloud Hosting & Deployment' },
      ],
      features: [
        'Personal profile & introduction section',
        'Direct contact links (Email, LinkedIn, GitHub, Phone)',
        'Structured education background details in table format',
        'Skills, certifications, strengths & languages known',
        'Hosted live on GitHub Pages cloud environment',
      ],
      structure: [
        'index.html — Main Portfolio Page Markup',
        'README.md — Project Documentation',
      ],
      tags: ['HTML5'],
      icon: 'fa-solid fa-laptop-code',
      demoUrl: 'https://sumitkumar817.github.io/porfolio/',
      githubUrl: 'https://github.com/Sumitkumar817/porfolio.git',
      bgGradient: 'from-[#7c3aed]/40 via-purple-900/50 to-slate-950/90',
      variant: 'twist',
      glowColor: 'hover:shadow-[0_25px_50px_rgba(168,85,247,0.35)]',
      direction: 'right',
      delay: 500,
      bannerColor: 'bg-gradient-to-r from-purple-700 via-indigo-700 to-slate-900',
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-16 max-w-7xl mx-auto z-20 relative">
      {/* HEADER WITH SCROLL REVEAL */}
      <ScrollReveal direction="left" duration={700} className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
        <div>
          <span className="text-[#a855f7] font-semibold text-sm tracking-wider uppercase inline-block mb-1">
            FEATURED PROJECTS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f1f1f1]">
            Some things I've built
          </h2>
        </div>
        <a
          href="https://github.com/Sumitkumar817"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[#a855f7] hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
        >
          View GitHub Profile <i className="fa-solid fa-arrow-right text-xs"></i>
        </a>
      </ScrollReveal>

      {/* PROJECTS 3D PARALLAX GRID WITH SCROLL REVEAL (3 CARDS PER ROW) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-1200">
        {projects.map((project, idx) => (
          <ScrollReveal key={idx} direction={project.direction} delay={project.delay} duration={750} className="h-full">
            <TiltCard variant={project.variant} maxTilt={18} className="h-full">
              <div className={`border border-white/10 rounded-2xl bg-white/[0.03] backdrop-blur-md overflow-hidden flex flex-col justify-between hover:border-[#a855f7]/60 transition-all duration-300 ${project.glowColor} h-full preserve-3d group`}>
                
                {/* THUMBNAIL AREA WITH OFFICIAL LOGO OR ICON */}
                <div className={`h-56 bg-gradient-to-br ${project.bgGradient} border-b border-white/10 flex items-center justify-center relative overflow-hidden preserve-3d p-4`}>
                  {project.logoImage ? (
                    <div className="w-full h-full flex items-center justify-center translate-z-30 transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={project.logoImage}
                        alt={project.title}
                        className="max-h-44 object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] rounded-xl bg-white/5 p-2 border border-white/10"
                      />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center translate-z-30 shadow-2xl group-hover:scale-115 group-hover:bg-[#7c3aed]/30 group-hover:border-[#a855f7] transition-all duration-300">
                      <i className={`${project.icon} text-3xl text-white group-hover:text-[#a855f7] transition-colors`}></i>
                    </div>
                  )}
                </div>

                {/* CARD BODY */}
                <div className="p-6 flex-1 flex flex-col justify-between preserve-3d">
                  <div>
                    <h3 className="text-xl font-bold text-[#f1f1f1] group-hover:text-[#a855f7] transition-colors translate-z-20">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9ca3af] mt-2.5 leading-relaxed translate-z-10">
                      {project.shortDescription}
                    </p>

                    {/* TECH TAGS */}
                    <div className="flex flex-wrap gap-2 mt-5 translate-z-30">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[0.7rem] font-semibold text-[#a855f7] bg-[#7c3aed]/15 border border-[#a855f7]/40 px-2.5 py-1 rounded-lg shadow-sm group-hover:border-[#a855f7] transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex items-center justify-between gap-2 mt-6 pt-4 border-t border-white/10 translate-z-40">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-3.5 py-2 bg-[#7c3aed]/15 border border-[#a855f7]/40 hover:bg-[#a855f7] hover:border-[#a855f7] text-[#a855f7] hover:text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 cursor-pointer shadow-sm"
                    >
                      <i className="fa-solid fa-circle-info text-[0.75rem]"></i> More Details
                    </button>

                    <div className="flex items-center gap-3">
                      {project.demoUrl && project.demoUrl !== '#' && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#22c55e] hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <i className="fa-solid fa-arrow-up-right-from-square text-[0.75rem]"></i> Live Demo
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#9ca3af] hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <i className="fa-brands fa-github text-[0.85rem]"></i> Code
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>

      {/* PROJECT DETAILS MODAL POPUP (HIDE MAIN WEBSITE DETAILS BEHIND SOLID BACKDROP) */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0a0a0f] backdrop-blur-3xl animate-fadeIn">
          <div className="relative w-full max-w-3xl bg-[#0d0d16] border border-[#a855f7]/40 rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] max-h-[92vh] flex flex-col">
            
            {/* MODAL HEADER BANNER */}
            <div className={`p-6 sm:p-8 ${selectedProject.bannerColor} relative flex items-center justify-between text-white shrink-0`}>
              <div className="flex items-center gap-4">
                {selectedProject.logoImage ? (
                  <img
                    src={selectedProject.logoImage}
                    alt={selectedProject.title}
                    className="w-16 h-16 object-contain rounded-2xl bg-white/10 p-1.5 border border-white/20 shadow-lg"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl border border-white/30 shadow-lg">
                    <i className={selectedProject.icon}></i>
                  </div>
                )}
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">{selectedProject.title}</h3>
                  <span className="inline-block text-xs font-semibold bg-black/40 border border-white/20 px-3 py-1 rounded-full mt-1">
                    {selectedProject.id === 'dhruv-tara' ? '🛡️ Women Safety SOS Platform' : '🌿 Waste Management AI Platform'}
                  </span>
                </div>
              </div>

              {/* CLOSE BUTTON */}
              <button
                onClick={() => setSelectedProject(null)}
                className="w-10 h-10 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center text-lg transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* MODAL BODY CONTENT */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#f1f1f1]">
              
              {/* LOGO DISPLAY IN MODAL */}
              {selectedProject.logoImage && (
                <div className="flex justify-center p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                  <img
                    src={selectedProject.logoImage}
                    alt="Eco AI Official Logo"
                    className="max-h-56 object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)]"
                  />
                </div>
              )}

              {/* MY ROLE HIGHLIGHT */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#7c3aed]/15 border border-[#a855f7]/40 flex items-start gap-3.5 shadow-md">
                <span className="text-[#a855f7] text-2xl mt-0.5"><i className="fa-solid fa-user-gear"></i></span>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#a855f7]">My Contribution</h4>
                  <p className="text-sm sm:text-base font-semibold text-white mt-0.5">{selectedProject.myRole}</p>
                </div>
              </div>

              {/* PROJECT OVERVIEW */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#9ca3af] mb-2">Project Overview</h4>
                <p className="text-sm text-[#9ca3af] leading-relaxed sm:text-base">{selectedProject.fullDescription}</p>
              </div>

              {/* LIVE DEMO BANNER IF AVAILABLE */}
              {selectedProject.demoUrl && selectedProject.demoUrl !== '#' && (
                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#22c55e]">Live Web Application</h4>
                    <p className="text-xs text-[#9ca3af] mt-0.5">Production environment hosted live on Vercel platform.</p>
                  </div>
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-[#22c55e] hover:bg-emerald-500 text-black font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors shrink-0"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square"></i> Visit Live App
                  </a>
                </div>
              )}

              {/* PROJECT STRUCTURE */}
              {selectedProject.structure && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#9ca3af] mb-2.5">📁 Project Structure</h4>
                  <div className="p-4 rounded-xl bg-black/50 border border-white/10 font-mono text-xs text-[#22c55e] space-y-1.5">
                    {selectedProject.structure.map((item, sIdx) => (
                      <p key={sIdx}>├── {item}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* ARCHITECTURE PIPELINE */}
              {selectedProject.architecture && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#9ca3af] mb-3">⚡ Tech Stack Architecture &amp; Data Pipeline</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.architecture.map((arch, aIdx) => (
                      <div key={aIdx} className="p-3 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-[#7c3aed]/20 text-[#a855f7] text-xs font-bold flex items-center justify-center shrink-0">
                          {aIdx + 1}
                        </span>
                        <div>
                          <p className="text-xs font-bold text-white">{arch.step}</p>
                          <p className="text-[0.7rem] text-[#9ca3af]">{arch.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* KEY FEATURES */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#9ca3af] mb-3">Key Features &amp; Deliverables</h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center text-xs sm:text-sm text-[#f1f1f1]">
                      <span className="w-2 h-2 rounded-full bg-[#a855f7] mr-3 shadow-[0_0_6px_#a855f7]"></span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              {/* TECH STACK TAGS */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#9ca3af] mb-2.5">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs font-semibold text-[#a855f7] bg-[#7c3aed]/15 border border-[#a855f7]/40 px-3 py-1.5 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* GITHUB REPO URL SECTION */}
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#9ca3af] mb-1.5">GitHub Repository URL</h4>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-mono text-[#a855f7] hover:underline break-all flex items-center gap-2"
                >
                  <i className="fa-brands fa-github text-base"></i> {selectedProject.githubUrl}
                </a>
              </div>

            </div>

            {/* MODAL FOOTER */}
            <div className="p-4 sm:p-6 border-t border-white/10 bg-black/40 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                {selectedProject.demoUrl && selectedProject.demoUrl !== '#' && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#22c55e] hover:bg-emerald-500 text-black font-bold rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-all shadow-md cursor-pointer"
                  >
                    <i className="fa-solid fa-arrow-up-right-from-square"></i> Open Live App
                  </a>
                )}
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-gradient-to-r from-[#7c3aed] to-[#a855f7] hover:from-[#a855f7] hover:to-[#7c3aed] text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  <i className="fa-brands fa-github text-base"></i> GitHub Repo
                </a>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
