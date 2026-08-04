import React from 'react';
import { ShieldCheck, FileText, Scan, Lock } from 'lucide-react';

export const BuiltToBeSimpleSection: React.FC = () => {
  return (
    <section id="how-it-works-section" className="py-16 md:py-24 px-4 bg-[#FCF9F7]">
      <div className="max-w-[1060px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        
        {/* Left Column: Title & Steps */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#1b1c1b] tracking-tight">
              Built to Be Simple.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md font-normal">
              No app to download. No tech skills needed. We handle the complex pricing data analysis so you don't have to.
            </p>
          </div>

          {/* Steps List */}
          <div className="space-y-6 pt-2">
            
            {/* Step 1 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full border border-neutral-300 text-neutral-500 text-xs font-medium flex items-center justify-center shrink-0 mt-0.5">
                1
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1b1c1b]">
                  Upload a photo
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 leading-normal">
                  Snap a picture of your itemized hospital bill.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full border border-neutral-300 text-neutral-500 text-xs font-medium flex items-center justify-center shrink-0 mt-0.5">
                2
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1b1c1b]">
                  We compare it
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 leading-normal">
                  Our system scans it against federal pricing guidelines.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-4">
              <div className="w-7 h-7 rounded-full border border-neutral-300 text-neutral-500 text-xs font-medium flex items-center justify-center shrink-0 mt-0.5">
                3
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1b1c1b]">
                  We text you
                </h3>
                <p className="text-xs sm:text-sm text-neutral-500 mt-0.5 leading-normal">
                  You get a clear report of errors and potential savings.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Security Card */}
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[420px] bg-white rounded-[24px] md:rounded-[28px] border border-neutral-200/80 p-10 md:p-12 text-center flex flex-col items-center justify-center min-h-[320px] shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
            
            {/* Minimalist Document Scan frame icon matching screenshot */}
            <div className="relative w-16 h-16 mb-4 flex items-center justify-center text-neutral-400">
              {/* Outer corner frame lines */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-neutral-400" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-neutral-400" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-neutral-400" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-neutral-400" />
              
              {/* Center document icon */}
              <div className="w-8 h-10 border border-neutral-400 rounded-xs flex flex-col justify-center gap-1 p-1">
                <div className="w-full h-0.5 bg-neutral-400 rounded-full" />
                <div className="w-3/4 h-0.5 bg-neutral-400 rounded-full" />
                <div className="w-full h-0.5 bg-neutral-400 rounded-full" />
              </div>
            </div>

            <h3 className="text-base font-semibold text-[#1b1c1b]">
              Secure Processing
            </h3>

            <p className="text-xs text-neutral-500 mt-2 max-w-[250px] leading-relaxed">
              Your data is encrypted and reviewed securely. We do not sell your information.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
