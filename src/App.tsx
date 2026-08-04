import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsBar } from './components/StatsBar';
import { SeeWhatWeCatchSection } from './components/SeeWhatWeCatchSection';
import { AnalyticsDiagramsSection } from './components/AnalyticsDiagramsSection';
import { BuiltToBeSimpleSection } from './components/BuiltToBeSimpleSection';
import { GetStartedSection } from './components/GetStartedSection';
import { Footer } from './components/Footer';
import { AuditDetailModal } from './components/AuditDetailModal';
import { InfoModals } from './components/InfoModals';
import { BillStatement } from './types';
import { defaultStatement } from './data/sampleBills';

export default function App() {
  const [activeAuditModal, setActiveAuditModal] = useState<BillStatement | null>(null);
  const [activeInfoModal, setActiveInfoModal] = useState<'how_it_works' | 'pricing' | 'privacy' | 'terms' | 'support' | null>(null);
  const [userPhone, setUserPhone] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');

  const scrollToGetStarted = () => {
    const el = document.getElementById('get-started-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAuditSubmit = (statement: BillStatement, phone: string, email: string) => {
    setUserPhone(phone);
    setUserEmail(email);
    setActiveAuditModal(statement);
  };

  return (
    <div className="min-h-screen bg-[#FCF9F7] text-[#1b1c1b] selection:bg-neutral-800 selection:text-white flex flex-col font-sans">
      {/* Navigation Bar */}
      <Navbar 
        onCheckMyBill={scrollToGetStarted}
        onOpenModal={(tab) => setActiveInfoModal(tab)}
      />

      {/* Main Container */}
      <main className="grow">
        {/* Hero Section */}
        <HeroSection onCheckMyBill={scrollToGetStarted} />

        {/* Key Metrics Stats Bar */}
        <StatsBar />

        {/* Interactive Analytics & Benchmark Diagrams */}
        <AnalyticsDiagramsSection />

        {/* See What We Catch Sample Statement */}
        <SeeWhatWeCatchSection 
          onOpenAuditDetail={(statement) => setActiveAuditModal(statement)} 
        />

        {/* Built to Be Simple Feature Section */}
        <BuiltToBeSimpleSection />

        {/* Get Started Bill Upload & Contact Form */}
        <GetStartedSection onAuditSubmit={handleAuditSubmit} />
      </main>

      {/* Footer */}
      <Footer onOpenModal={(tab) => setActiveInfoModal(tab)} />

      {/* Interactive Audit Result Breakdown Modal */}
      {activeAuditModal && (
        <AuditDetailModal
          statement={activeAuditModal}
          phoneNumber={userPhone}
          email={userEmail}
          onClose={() => setActiveAuditModal(null)}
        />
      )}

      {/* General Information Modals */}
      <InfoModals
        type={activeInfoModal}
        onClose={() => setActiveInfoModal(null)}
        onCheckMyBill={scrollToGetStarted}
      />
    </div>
  );
}
