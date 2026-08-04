import React from 'react';
import { X, CheckCircle2, Shield, DollarSign, HelpCircle, FileText } from 'lucide-react';
import { caseStudies } from '../data/sampleBills';

interface InfoModalProps {
  type: 'how_it_works' | 'pricing' | 'privacy' | 'terms' | 'support' | null;
  onClose: () => void;
  onCheckMyBill: () => void;
}

export const InfoModals: React.FC<InfoModalProps> = ({ type, onClose, onCheckMyBill }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] border border-neutral-200 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col">
        
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-neutral-100 px-6 py-5 flex items-center justify-between z-10">
          <h3 className="text-xl font-semibold text-[#1b1c1b]">
            {type === 'how_it_works' && 'How FairBill Works'}
            {type === 'pricing' && '100% Free Audit — Pricing Model'}
            {type === 'privacy' && 'Privacy Policy'}
            {type === 'terms' && 'Terms of Service'}
            {type === 'support' && 'Contact Support'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 space-y-6 text-neutral-700 text-sm leading-relaxed">

          {type === 'how_it_works' && (
            <div className="space-y-6">
              <p>
                Hospital billing systems use complex charge master codes and internal markup multipliers that often lead to unbundled fees, upcoding, and erroneous duplicate charges.
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-neutral-200 bg-[#FCF9F7]">
                  <h4 className="font-semibold text-neutral-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-black text-white text-xs flex items-center justify-center font-bold">1</span>
                    Document Digitization & OCR
                  </h4>
                  <p className="text-xs text-neutral-600 mt-1">
                    When you upload an itemized bill (or photo), our system parses line items, CPT/HCPCS codes, and billing descriptions.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-200 bg-[#FCF9F7]">
                  <h4 className="font-semibold text-neutral-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-black text-white text-xs flex items-center justify-center font-bold">2</span>
                    Federal CMS Pricing Comparison
                  </h4>
                  <p className="text-xs text-neutral-600 mt-1">
                    We cross-reference every charge against official Centers for Medicare & Medicaid Services (CMS) fee schedules and fair market regional benchmarks.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-200 bg-[#FCF9F7]">
                  <h4 className="font-semibold text-neutral-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-black text-white text-xs flex items-center justify-center font-bold">3</span>
                    Audit Summary & Text Alert
                  </h4>
                  <p className="text-xs text-neutral-600 mt-1">
                    You receive an itemized breakdown showing flagged overcharges, upcoded consultation levels, and an auto-formatted formal hospital dispute letter.
                  </p>
                </div>
              </div>
            </div>
          )}

          {type === 'pricing' && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-black text-white text-center space-y-2">
                <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">THE FAIRBILL GUARANTEE</span>
                <h4 className="text-2xl font-bold">100% Free Initial Audit</h4>
                <p className="text-xs text-neutral-300 max-w-sm mx-auto">
                  No credit card required. No upfront charges. We scan your hospital bill completely free of charge.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50">
                  <h5 className="font-bold text-neutral-900 mb-1">Free Audit Report</h5>
                  <p className="text-neutral-600">You receive a complete line-item breakdown of all detected upcodes and excessive markups at zero cost.</p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50">
                  <h5 className="font-bold text-neutral-900 mb-1">Success-Only Resolution</h5>
                  <p className="text-neutral-600">If you choose to have our patient advocates file formal disputes on your behalf, we only keep 15% of actual savings recovered.</p>
                </div>
              </div>
            </div>
          )}

          {type === 'privacy' && (
            <div className="space-y-3 text-xs leading-relaxed text-neutral-600">
              <h4 className="font-semibold text-neutral-900 text-sm">HIPAA & Data Privacy Policy</h4>
              <p>
                At FairBill, we respect patient privacy. Your medical records, itemized bills, phone numbers, and diagnostic codes are encrypted in transit and at rest using bank-grade 256-bit AES encryption.
              </p>
              <p>
                We **NEVER** sell, rent, or monetize your personal health information (PHI) or contact information to third-party advertisers, insurance providers, or data brokers.
              </p>
              <p>
                Your data is exclusively accessed to perform pricing comparison analysis against public CMS fee schedules.
              </p>
            </div>
          )}

          {type === 'terms' && (
            <div className="space-y-3 text-xs leading-relaxed text-neutral-600">
              <h4 className="font-semibold text-neutral-900 text-sm">Terms of Service</h4>
              <p>
                FairBill provides automated billing auditing tools based on publicly available CMS hospital fee benchmark datasets.
              </p>
              <p>
                FairBill does not provide formal legal representation or medical advice. Results provided are informational estimates intended to assist patients in understanding hospital billing line items.
              </p>
            </div>
          )}

          {type === 'support' && (
            <div className="space-y-4">
              <p className="text-xs text-neutral-600">
                Have questions about your audit report or need assistance disputing a hospital statement? Our billing advocates are available Monday through Friday, 8am - 6pm EST.
              </p>

              <div className="p-4 rounded-xl border border-neutral-200 bg-[#FCF9F7] space-y-2 font-mono text-xs">
                <div>
                  <span className="text-neutral-400 block text-[10px]">EMAIL ADVOCACY TEAM</span>
                  <span className="text-neutral-800 font-medium">support@fairbill-audit.com</span>
                </div>
                <div>
                  <span className="text-neutral-400 block text-[10px]">PATIENT HELPLINE</span>
                  <span className="text-neutral-800 font-medium">+1 (800) 555-FAIR</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-neutral-100 px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => {
              onClose();
              onCheckMyBill();
            }}
            className="bg-[#05060B] text-white px-5 py-2 rounded-xl text-xs font-medium hover:bg-black transition-colors"
          >
            Start Free Audit
          </button>
          <button
            onClick={onClose}
            className="text-xs text-neutral-500 hover:text-black font-medium"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
