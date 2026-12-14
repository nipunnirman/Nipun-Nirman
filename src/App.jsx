import { useCallback, useState } from 'react';
import { Preloader } from './components/Preloader';
import { useScrollReveal } from './hooks/useScrollReveal';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChatButton } from './components/ChatButton';
import { RAGChatInterface } from './components/RAGChatInterface';
import { experiencesData } from './data/experience';
import { projectsData } from './data/projects';
import { skillsData } from './data/skills';
import { certificationsData } from './data/certifications';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const handleLoaded = useCallback(() => {
    document.body.classList.add('loaded');
    setLoaded(true);
  }, []);
  useScrollReveal(loaded);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Preloader onDone={handleLoaded} />
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      <div id="home">
        <HeroSection
          loaded={loaded}
          stats={{
            projects: projectsData.length,
            certifications: certificationsData.length,
            roles: experiencesData.length,
          }}
        />
      </div>
      <div id="projects"><ProjectsSection projects={projectsData} /></div>
      <div id="about"><SkillsSection skills={skillsData} /></div>
      <div id="experience"><ExperienceSection experiences={experiencesData} /></div>
      <div id="certifications"><CertificationsSection certifications={certificationsData} /></div>
      <div id="contact"><ContactSection /></div>
      <Footer />

      <ChatButton onClick={() => setIsChatOpen(true)} />
      <RAGChatInterface isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}

export default App;
