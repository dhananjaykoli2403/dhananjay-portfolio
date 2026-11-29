import { AmbientBackground } from '../ui/AmbientBackground';
import { TechBackground } from '../ui/TechBackground';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

/**
 * Top-level application layout shell combining ambient background,
 * subtle tech/math atmosphere, sticky navbar, main scrollable content, and footer.
 */
export function MainLayout({ children }) {
  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <AmbientBackground />
      <TechBackground />
      <Navbar />
      <main className="relative z-10 flex-1 pt-20">{children}</main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
