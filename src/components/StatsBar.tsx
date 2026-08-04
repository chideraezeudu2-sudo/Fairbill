import React from 'react';

export const StatsBar: React.FC = () => {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 my-6">
      <div className="border-t border-b border-neutral-200/80 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 text-center divide-y md:divide-y-0 md:divide-x divide-neutral-200/70">
          
          {/* Stat 1 */}
          <div className="flex flex-col items-center justify-center px-4 py-2 md:py-0">
            <span className="text-4xl sm:text-5xl font-semibold text-[#1b1c1b] tracking-tight">
              80%
            </span>
            <span className="text-[11px] font-bold tracking-[0.25em] text-neutral-500 uppercase mt-2.5">
              OF BILLS CONTAIN ERRORS
            </span>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center justify-center px-4 py-2 md:py-0">
            <span className="text-4xl sm:text-5xl font-semibold text-[#1b1c1b] tracking-tight">
              $1,300
            </span>
            <span className="text-[11px] font-bold tracking-[0.25em] text-neutral-500 uppercase mt-2.5">
              AVERAGE OVERCHARGE FOUND
            </span>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center justify-center px-4 py-2 md:py-0">
            <span className="text-4xl sm:text-5xl font-semibold text-[#1b1c1b] tracking-tight">
              $220B
            </span>
            <span className="text-[11px] font-bold tracking-[0.25em] text-neutral-500 uppercase mt-2.5">
              TOTAL US MEDICAL DEBT
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};
