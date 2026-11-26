import CosmicBackground from './components/CosmicBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-100">
      {/* Background space cosmic canvas & nebulas */}
      <CosmicBackground />

      {/* Main navigation */}
      <Navbar />

      {/* Structured Sections */}
      <main id="main-content">
        {/* 1. Hero / Home */}
        <HeroSection />

        {/* 2. About Me */}
        <AboutSection />

        {/* 3. Education */}
        <EducationSection />

        {/* 4. Skills */}
        <SkillsSection />

        {/* 5. Projects */}
        <ProjectsSection />

        {/* 6. Achievements */}
        <AchievementsSection />

        {/* 7. Contact */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
