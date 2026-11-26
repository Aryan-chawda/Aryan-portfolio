# Aryan Singh - Personal Portfolio Website

A modern, high-performance personal portfolio website built for **Aryan Singh**, BSc Biotechnology student at **JECRC University, Jaipur**. Features a space cosmic background with interactive starfield, glowing nebulae, modern cards, and smooth navigation.

---

## 🚀 Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Space Grotesk, Inter, JetBrains Mono
- **Deployment**: [Vercel](https://vercel.com/) (configured via `vercel.json`)

---

## 🌌 Features & Sections

1. **Space Cosmic Background**: Custom HTML5 Canvas starfield with realistic twinkle, cosmic drift, and nebula gradients with accessibility support for `prefers-reduced-motion`.
2. **Hero Section**:
   - Aryan Singh's name with cosmic text gradient.
   - Subtitle: *"BSC Student | Bio Technology"*.
   - Location & University badges: *JECRC University • Jaipur, India*.
   - Direct CTA buttons: **View Projects** and **Contact Me**.
   - Interactive Biotech × AI orbital card visual.
3. **About Me**:
   - Professional, student-friendly introduction combining life sciences with computing.
   - 4 focus highlight cards: *Biotech Foundation*, *AI & Generative AI*, *Web Development*, *Practical Builder*.
4. **Education**:
   - Degree, College (*JECRC University*), Location (*Jaipur, India*), and status.
   - 6 relevant coursework and learning area tags.
5. **Skills**:
   - 8 attractive, structured skill domain cards:
     - Personal and Professional Skills
     - Modern Technology Skills
     - Business Skills
     - Communication Skills
     - Artificial Intelligence
     - Generative AI
     - Web Development
     - Digital Productivity
6. **Projects**:
   - **Personal Portfolio Website**
   - **AI Website Project**
   - **Student Productivity Project**
   - Each with live action links, source code buttons, and tech tags.
7. **Achievements**:
   - Interactive category filter tabs (*All*, *Certifications*, *Hackathons*, *Courses*, *Awards*, *Other*).
   - Easily extensible slots for upcoming credentials and honors.
8. **Contact & Socials**:
   - One-click copy for email (`aryannchawda@gmail.com`).
   - Direct links to LinkedIn (`Aryansingh`) and GitHub (`GITHUB`).
   - Quick Message form triggering default email client without backend overhead.
9. **Responsive Navigation & Mobile Drawer**:
   - Glassmorphic fixed navbar with active section indicator.
   - Accessible mobile/tablet hamburger navigation drawer.

---

## 🛠️ How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## ✏️ How to Update Your Information

All portfolio text, links, skills, projects, and achievements are organized in a single file:
👉 `src/data/portfolioData.js`

To add a new project or achievement, simply add a new object to `PROJECTS_DATA` or `ACHIEVEMENTS_ITEMS`.

---

## 🌐 Deploying to Vercel

This repository is already configured with `vercel.json`:
1. Push this folder to your GitHub repository.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Framework Preset: **Vite**
4. Click **Deploy**!
