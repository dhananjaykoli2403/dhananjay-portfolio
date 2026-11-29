import { MainLayout } from './components/layout/MainLayout';
import { HeroShell } from './sections/HeroShell';
import {
  AboutSection,
  AchievementsSection,
  ContactSection,
  ExperienceSection,
  LearningSection,
  ProjectsSection,
  SkillsSection,
} from './sections/PortfolioSections';

function App() {
  return (
    <MainLayout>
      <HeroShell />
      <AboutSection />
      <SkillsSection />
      <LearningSection />
      <ExperienceSection />
      <AchievementsSection />
      <ProjectsSection />
      <ContactSection />
    </MainLayout>
  );
}

export default App;
