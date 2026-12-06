import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function MainLayout({ children }) {
  return (
    <div className="site-shell flex min-h-screen flex-col bg-[#101116] text-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
