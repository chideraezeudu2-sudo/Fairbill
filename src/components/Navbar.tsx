import React from 'react';

interface NavbarProps {
  onCheckMyBill: () => void;
  onOpenModal: (tab: 'how_it_works' | 'pricing') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCheckMyBill, onOpenModal }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FCF9F7]/90 backdrop-blur-md border-b border-neutral-200/40 transition-all">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#" 
          className="text-2xl font-semibold tracking-tight text-[#1b1c1b] hover:opacity-80 transition-opacity"
          id="nav-logo-link"
        >
          FairBill
        </a>

        {/* Navigation Links (Case Studies removed) */}
        <nav className="hidden md:flex items-center space-x-9 text-[15px] font-normal text-neutral-600">
          <button
            onClick={() => onOpenModal('how_it_works')}
            className="hover:text-black transition-colors cursor-pointer py-1"
            id="nav-link-how-it-works"
          >
            How It Works
          </button>
          <button
            onClick={() => onOpenModal('pricing')}
            className="hover:text-black transition-colors cursor-pointer py-1"
            id="nav-link-pricing"
          >
            Pricing
          </button>
        </nav>

        {/* CTA Button */}
        <div>
          <button
            onClick={onCheckMyBill}
            id="nav-cta-check-my-bill"
            className="bg-[#05060B] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-black/85 transition-all shadow-sm cursor-pointer active:scale-95"
          >
            Check My Bill
          </button>
        </div>
      </div>
    </header>
  );
};
