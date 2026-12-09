import { MainLayout } from './components/layout/MainLayout';
import { HeroShell } from './sections/HeroShell';
import { OrbitalExperience } from './sections/OrbitalExperience';

function App() {
  return (
    <MainLayout>
      <HeroShell />
      <OrbitalExperience />
    </MainLayout>
  );
}

export default App;
