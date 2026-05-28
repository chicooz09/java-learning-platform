/**
 * Home Page
 * 
 * Design Philosophy: Modernismo Corporativo Refinado
 * - Comprehensive Java learning platform
 * - Multiple sections covering history, syntax, architecture, and resources
 * - Professional layout with elegant typography and spacing
 */

import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import HistoryTimeline from '@/components/HistoryTimeline';
import SyntaxExamples from '@/components/SyntaxExamples';
import StructureArchitecture from '@/components/StructureArchitecture';
import Resources from '@/components/Resources';
import InteractiveMaterials from '@/components/InteractiveMaterials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F7F4]">
      <Navigation />
      <Hero />
      <HistoryTimeline />
      <SyntaxExamples />
      <StructureArchitecture />
      <Resources />
      <InteractiveMaterials />
      <Footer />
    </div>
  );
}
