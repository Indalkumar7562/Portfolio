# Indal Kumar — Frontend Engineer & Product Designer Portfolio

> Targeted for: **UI / Frontend Engineer – Product & UX Design** at **Demandbase** and leading B2B product teams.

A production-ready personal portfolio demonstrating strong frontend engineering capabilities, modern React & TypeScript development, UI/UX design understanding, product thinking, and real-world project development experience.

---

## 🌟 Highlights & Architecture

- **Frontend Tech Stack**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React.
- **Design Aesthetic**: Premium SaaS & Product Engineer style — deep charcoal background (`#0A0D14`), electric violet & cyan accents (`#8B5CF6`, `#38BDF8`), Inter / Geist typography, and subtle ambient glows.
- **Dedicated UX Case Study**: *"From Idea to Interface"* — an interactive 6-stage product journey for **UniScholar**, featuring an interactive low-fidelity wireframe vs. high-fidelity design toggle across Student Dashboard, Scholarship Listing, and Eligibility Assessment flows.
- **Interactive Visual Composition**: Real-time Design System playground, token switcher, and typed component contract in the Hero section.
- **Interactive Project Previews**: Architectural UI previews and deep-dive modals for UniScholar (~70% time reduction), Mini ERP + CRM Portal, Multi-Agent AI Platform, and Netflix Clone.
- **Express Backend Integration**: Validated `/api/contact` endpoint recording messages to `backend/data/messages.json`, with health check `/api/health`, CORS, and graceful frontend fallbacks.
- **Printable Resume Preview**: In-app CV modal with one-click print/PDF export and contact actions.

---

## 📂 Project Structure

```
portfolio-fullstack/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Sticky navigation with blur, active spy & mobile drawer
│   │   ├── Hero.tsx               # Hero banner with role positioning & quick CTAs
│   │   ├── HeroVisual.tsx         # Interactive design system token playground & code preview
│   │   ├── About.tsx              # Split bio, education, philosophy & professional focus
│   │   ├── Skills.tsx             # Modern categorized skills dashboard (no fake percentages)
│   │   ├── Projects.tsx           # Featured project showcase with primary UniScholar spotlight
│   │   ├── ProjectPreviewMockup.tsx # High-fidelity interactive browser UI mockups
│   │   ├── ProjectModal.tsx       # Deep-dive architecture and contribution modal
│   │   ├── CaseStudies.tsx        # "From Idea to Interface" UniScholar product design case study
│   │   ├── WireframeMockup.tsx    # Interactive Lo-Fi Wireframe & Hi-Fi system switcher
│   │   ├── Education.tsx          # Parul University B.Tech CSE timeline & coursework
│   │   ├── Contact.tsx            # Contact form with Express API integration & quick channels
│   │   ├── Footer.tsx             # Editorial footer with back-to-top and copyright
│   │   └── ResumeModal.tsx        # Printable, clean curriculum vitae sheet
│   ├── data/
│   │   ├── profile.ts             # Personal data, bio, editable LinkedIn, education
│   │   ├── projects.ts            # Detailed project descriptions, features, contributions
│   │   ├── skills.ts              # Categorized skills with editable Figma & TS notes
│   │   └── caseStudies.ts         # UniScholar UX case study steps, deliverables, metrics
│   ├── App.tsx                    # Root application component
│   ├── main.tsx                   # React DOM entry point
│   ├── index.css                  # Tailwind directives, custom scrollbar & glows
│   └── vite-env.d.ts              # Vite client types & environment variables
├── backend/
│   ├── server.js                  # Express backend with input validation & auto-port fallback
│   ├── package.json
│   └── data/
│       └── messages.json          # Contact submissions store
├── index.html                     # Root HTML with SEO meta tags & Inter typography
├── vite.config.ts                 # Vite bundler with '/api' proxy
├── tailwind.config.js             # Custom palette, animations & font families
├── tsconfig.json                  # TypeScript strict compiler options
├── package.json                   # Root package dependencies and scripts
└── .env                           # Environment configuration (VITE_API_URL=/api)
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Frontend (Vite)
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### 3. Start the Backend (Express API)
In a separate terminal:
```bash
npm run server
```
The server will run on `http://localhost:5001` (or next open port).  
- Health check: `http://localhost:5001/api/health`
- Submissions log: `backend/data/messages.json`

*(Note: The frontend operates seamlessly even if the backend is off, providing a graceful fallback with direct email mailto links).*

### 4. Build for Production
```bash
npm run build
```
Creates an optimized production bundle in `dist/`.

---

## ⚙️ Configuration & Customization

- **LinkedIn URL**: Update `social.linkedin` in [`src/data/profile.ts`](file:///c:/Users/Asus/Downloads/portfolio-fullstack/portfolio-fullstack/src/data/profile.ts).
- **Figma & TypeScript Notes**: Update `proficiencyNote` values in [`src/data/skills.ts`](file:///c:/Users/Asus/Downloads/portfolio-fullstack/portfolio-fullstack/src/data/skills.ts).
- **Production API URL**: When deploying frontend to Vercel/Netlify and backend to Render/Railway, set `VITE_API_URL=https://your-api.onrender.com/api` in your deployment environment variables or `.env`.

---

## 👨‍💻 Candidate Details

- **Name**: Indal Kumar
- **Positioning**: Frontend Engineer | UI/UX Enthusiast | Product Developer
- **University**: Parul University, Vadodara, Gujarat (Final-Year B.Tech CSE)
- **GitHub**: [github.com/Indalkumar7562](https://github.com/Indalkumar7562)
- **Email**: [indalkumar62073@gmail.com](mailto:indalkumar62073@gmail.com)
