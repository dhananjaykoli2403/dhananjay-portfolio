import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollAtmosphere } from '../ui/ScrollAtmosphere';

export function MainLayout({ children }) {
  return (
    <div className="site-shell min-h-screen text-white">
      <ScrollAtmosphere />
      <div className="site-content flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
