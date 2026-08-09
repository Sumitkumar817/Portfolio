# 🚀 Sumit Kumar - Modern 3D Developer Portfolio

A high-performance, visually stunning 3D developer portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **HTML5 Canvas 3D Graphics**. Designed with glassmorphism, dynamic micro-interactions, responsive 3D tilt effects, and custom scroll animations.

![Portfolio Banner](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## ✨ Features & Highlights

- **🎨 Modern Glassmorphic UI**: Vibrant gradient accents, dark mode theme (`#0a0a0f`), translucent panels, and sleek backdrop filters.
- **🌌 Interactive 3D Canvas (`Canvas3D.jsx`)**: Custom HTML5 Canvas rendering floating 3D geometric polyhedra, rotating wireframes, and animated starfield particle networks.
- **💡 Dynamic Cursor Light (`CursorLight.jsx`)**: Real-time cursor light tracking for immersive depth effects.
- **🎛️ 3D Tilt Card Component (`TiltCard.jsx`)**: Custom perspective transform card tilt physics on mouse hover with multiple variants (`lift`, `twist`, `float`, `flip`).
- **📜 Scroll Reveal Animations (`ScrollReveal.jsx`)**: Smooth entrance animations for sections using `IntersectionObserver`.
- **📄 Resume Download Integration**: Direct link to download Sumit's resume (`Google Drive`) from the Navbar, Hero banner, and About section.
- **💼 Interactive Project Showcase**: Filterable project gallery with detailed modal dialogs, key features, technology badges, and live demo / GitHub links.
- **🎓 Interactive About Section**: Tabbed panel view showcasing *What I Do*, *Education (B.Tech CGPA 9.1)*, and *Hackathon Leadership*.
- **⚡ Technical Skills Matrix**: Categorized tech stack covering Frontend, Backend, Databases, Tools, and Core CS Fundamentals.
- **📬 Working Contact Form**: Integrated with FormSubmit AJAX handler and native email client fallback.
- **🔔 Toast Notification System**: Real-time user feedback for actions and form submissions.

---

## 🛠️ Tech Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend Core** | React 18, JavaScript (ES6+), HTML5, CSS3 |
| **Build Tooling** | Vite 5 |
| **Styling & UI** | Tailwind CSS 3.4, PostCSS, FontAwesome 6, Lucide Icons |
| **3D & Graphics** | HTML5 Canvas API, Custom 3D Math Engine & Physics |
| **Deployment** | Vercel / Netlify / GitHub Pages |

---

## 📁 Project Structure

```text
portfolio/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable UI & 3D components
│   │   ├── About.jsx        # About section with tabbed views & stats
│   │   ├── Canvas3D.jsx     # HTML5 Canvas 3D particle & wireframe engine
│   │   ├── Certifications.jsx # Certificates & Achievements
│   │   ├── Contact.jsx      # Contact form with AJAX form submit
│   │   ├── CursorLight.jsx  # Dynamic radial cursor tracking light
│   │   ├── Experience.jsx   # Experience timeline
│   │   ├── Footer.jsx       # Footer with back-to-top feature
│   │   ├── Hero.jsx         # Hero banner with floating 3D widgets
│   │   ├── Navbar.jsx       # Fixed header navigation & CV download button
│   │   ├── Projects.jsx     # Projects grid with interactive modals
│   │   ├── ScrollReveal.jsx # IntersectionObserver scroll animations
│   │   ├── Skills.jsx       # Technical skills matrix
│   │   ├── Testimonials.jsx # Peer recommendations & feedback
│   │   ├── TiltCard.jsx     # 3D Tilt container component
│   │   └── Toast.jsx        # Toast notification system
│   ├── img/                 # Images & media assets
│   ├── App.jsx              # Main application component & layout state
│   ├── index.css            # Global Tailwind directives & custom CSS
│   └── main.jsx             # React DOM entry point
├── package.json             # Project scripts and dependencies
├── tailwind.config.js       # Tailwind CSS configuration
├── vite.config.js           # Vite build configuration
└── README.md                # Project documentation
```

---

## 🚀 Getting Started Locally

### Prerequisites
Make sure you have **Node.js** (v16.0 or higher) and **npm** installed on your system.

### 1. Clone the Repository
```bash
git clone https://github.com/Sumitkumar817/Portfolio.git
cd Portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` to view the application live.

### 4. Build for Production
To generate an optimized production bundle:
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🔗 Links & Socials

- **Portfolio Live Link**: [sumitkumar.dev](https://github.com/Sumitkumar817)
- **LinkedIn**: [Sumit Kumar](https://www.linkedin.com/in/sumit-kumar2s205ksk/)
- **GitHub**: [@Sumitkumar817](https://github.com/Sumitkumar817)
- **Resume**: [Download Resume (PDF)](https://drive.google.com/file/d/13CUQ3ofWb7deoGt_apYFFd7ANIFyfpUv/view?usp=drivesdk)
- **Email**: [sumit.geekroom@gmail.com](mailto:sumit.geekroom@gmail.com)

---

## 📄 Copyright & License

© Sumit Kumar. All rights reserved.
