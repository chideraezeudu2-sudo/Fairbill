import React, { useState } from 'react';
import { BillStatement } from '../types';
import { defaultStatement, additionalSampleBills } from '../data/sampleBills';
import { PieChart, Info, CheckCircle2 } from 'lucide-react';

interface SeeWhatWeCatchSectionProps {
  onOpenAuditDetail: (statement: BillStatement) => void;
}

export const SeeWhatWeCatchSection: React.FC<SeeWhatWeCatchSectionProps> = ({ onOpenAuditDetail }) => {
  const [selectedKey, setSelectedKey] = useState<string>('er_visit');
  const activeStatement: BillStatement = additionalSampleBills[selectedKey] || defaultStatement;

  return (
    <section className="py-16 md:py-24 px-4 bg-[#FCF9F7]">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1b1c1b] tracking-tight">
            See What We Catch
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base mt-2.5 leading-relaxed font-normal">
            Our system identifies discrepancies between your bill and standard hospital pricing data.
          </p>

          {/* Preset Selector tabs for interactive exploration */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setSelectedKey('er_visit')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedKey === 'er_visit'
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300'
              }`}
            >
              ER Visit Sample
            </button>
            <button
              onClick={() => setSelectedKey('knee_mri')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedKey === 'knee_mri'
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300'
              }`}
            >
              MRI Scan Sample
            </button>
            <button
              onClick={() => setSelectedKey('lab_work')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedKey === 'lab_work'
                  ? 'bg-black text-white shadow-xs'
                  : 'bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300'
              }`}
            >
              Lab Work Sample
            </button>
          </div>
        </div>

        {/* The Card */}
        <div className="max-w-[740px] mx-auto bg-white rounded-[24px] md:rounded-[28px] border border-neutral-200/80 p-6 md:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition-all">
          
          {/* Card Top Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-4 mb-5 font-mono text-xs text-neutral-400">
            <div>
              <span className="uppercase tracking-wider">{activeStatement.statementId}</span>
            </div>
            <div>
              <span className="uppercase tracking-wider mr-2">DATE OF SERVICE</span>
              <span className="text-neutral-700 font-medium">{activeStatement.dateOfService}</span>
            </div>
          </div>

          {/* Hospital Name */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-[#1b1c1b]">
              {activeStatement.hospitalName}
            </h3>
          </div>

          {/* Items List */}
          <div className="space-y-4">
            {activeStatement.items.map((item) => (
              <div 
                key={item.id} 
                className="group p-3.5 rounded-xl hover:bg-[#FCF9F7] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-transparent hover:border-neutral-200/60"
              >
                {/* Left side info */}
                <div>
                  <div className="text-sm font-medium text-[#1b1c1b] group-hover:text-black">
                    {item.description}
                  </div>
                  <div className="font-mono text-xs text-neutral-400 mt-0.5">
                    {item.cptCode || item.category || 'Line Item'}
                  </div>
                </div>

                {/* Right side prices and badges */}
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <div className="text-right">
                    {item.issueType !== 'NONE' && item.originalPrice !== item.auditedPrice && (
                      <span className="line-through text-neutral-400 font-mono text-xs mr-2 block sm:inline">
                        ${item.originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    )}
                    <span className="font-mono text-sm font-semibold text-[#1b1c1b]">
                      ${item.auditedPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  {/* Badge */}
                  {item.issueType === 'UPCODED' && (
                    <span className="bg-[#30302f] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[4px] shrink-0">
                      UPCODED
                    </span>
                  )}
                  {item.issueType === 'OVERCHARGE' && (
                    <span className="bg-[#46464b] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[4px] shrink-0">
                      OVERCHARGE
                    </span>
                  )}
                  {item.issueType === 'DUPLICATE' && (
                    <span className="bg-[#675d4d] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[4px] shrink-0">
                      DUPLICATE
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Potential Savings Box */}
          <div className="bg-[#f2efec] rounded-[16px] p-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#05060B] text-white flex items-center justify-center shrink-0">
                <PieChart className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-sm font-medium text-[#1b1c1b] block">
                  Potential savings found:
                </span>
                <span className="text-xs text-neutral-500 font-mono">
                  Calculated against regional CMS benchmarks
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#1b1c1b] tracking-tight">
                ${activeStatement.potentialSavings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>

              <button
                onClick={() => onOpenAuditDetail(activeStatement)}
                className="bg-black text-white text-xs px-3.5 py-2 rounded-lg font-medium hover:bg-neutral-800 transition-colors cursor-pointer hidden sm:block"
                id="view-full-breakdown-btn"
              >
                View Details
              </button>
            </div>
          </div>

          <div className="mt-4 text-center">
            <button
              onClick={() => onOpenAuditDetail(activeStatement)}
              className="text-xs text-neutral-500 hover:text-black font-medium underline cursor-pointer"
            >
              Click here to view interactive line-by-line audit report
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
