import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onCheckMyBill: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCheckMyBill }) => {
  return (
    <section className="relative pt-16 pb-16 md:pt-24 md:pb-20 text-center hero-radial-bg px-4 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-semibold text-[#1b1c1b] tracking-tight leading-[1.12] max-w-3xl mx-auto">
          Hospital Billed You Wrong? <br className="hidden sm:inline" />
          Find Out — For Free.
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-base sm:text-lg text-neutral-600 max-w-[620px] mx-auto leading-relaxed font-normal">
          4 out of 5 hospital bills contain errors. We compare yours to public federal pricing data and tell you what you may be owed.
        </p>

        {/* Main Action Button */}
        <div className="mt-8 flex flex-col items-center">
          <button
            onClick={onCheckMyBill}
            id="hero-cta-check-my-bill"
            className="group bg-[#05060B] text-white px-8 py-4 rounded-full text-base font-semibold shadow-md hover:bg-black/90 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center gap-3 cursor-pointer"
          >
            <span>Check My Bill — Free</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Micro Verification text */}
          <div className="mt-4 flex items-center gap-1.5 text-neutral-500 text-[13px] font-mono tracking-tight">
            <ShieldCheck className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span>No signup. No credit card. Results reviewed personally.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
