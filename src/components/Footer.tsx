import React from 'react';

interface FooterProps {
  onOpenModal: (tab: 'privacy' | 'terms' | 'support') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  return (
    <footer className="bg-[#FCF9F7] border-t border-neutral-200/80 py-12 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        {/* Left Side: Brand & Legal Notice */}
        <div>
          <h4 className="text-xl font-semibold tracking-tight text-[#1b1c1b]">
            FairBill
          </h4>
          <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed font-normal max-w-md">
            © 2024 FairBill. All rights reserved. FairBill is a billing audit tool, not legal or medical advice.
          </p>
        </div>

        {/* Right Side: Links */}
        <div className="flex items-center space-x-6 text-xs text-neutral-600">
          <button
            onClick={() => onOpenModal('privacy')}
            className="hover:text-black transition-colors cursor-pointer py-1"
            id="footer-privacy-link"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onOpenModal('terms')}
            className="hover:text-black transition-colors cursor-pointer py-1"
            id="footer-terms-link"
          >
            Terms of Service
          </button>
          <button
            onClick={() => onOpenModal('support')}
            className="hover:text-black transition-colors cursor-pointer py-1"
            id="footer-support-link"
          >
            Contact Support
          </button>
        </div>

      </div>
    </footer>
  );
};
