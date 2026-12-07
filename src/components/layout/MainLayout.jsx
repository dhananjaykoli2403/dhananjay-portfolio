import { lazy, Suspense } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollAtmosphere } from '../ui/ScrollAtmosphere';

const CodingPillarScene = lazy(() => import('../../sections/CodingPillarScene').then((module) => ({
  default: module.CodingPillarScene,
})));

export function MainLayout({ children }) {
  return (
    <div className="site-shell min-h-screen text-white">
      <ScrollAtmosphere />
      <Suspense fallback={<div className="coding-pillar-loading" aria-hidden="true" />}>
        <CodingPillarScene />
      </Suspense>
      <div className="site-content flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
