import React, { useState } from 'react';
import { BillStatement } from '../types';
import { X, CheckCircle2, AlertTriangle, FileText, Download, Copy, Check, ArrowRight } from 'lucide-react';

interface AuditDetailModalProps {
  statement: BillStatement;
  phoneNumber?: string;
  email?: string;
  onClose: () => void;
}

export const AuditDetailModal: React.FC<AuditDetailModalProps> = ({
  statement,
  phoneNumber,
  email,
  onClose
}) => {
  const [copiedLetter, setCopiedLetter] = useState(false);
  const [showDisputeLetter, setShowDisputeLetter] = useState(false);

  const totalOriginal = statement.items.reduce((sum, item) => sum + item.originalPrice, 0);
  const totalAudited = statement.items.reduce((sum, item) => sum + item.auditedPrice, 0);

  const disputeLetterText = `[DATE]

To: Billing Department / Patient Accounts
${statement.hospitalName}

RE: AUDIT NOTICE & FORMAL CHARGE DISPUTE
Account/Statement ID: ${statement.statementId}
Date of Service: ${statement.dateOfService}

To Whom It May Concern,

I am writing to formally dispute line-item charges on the statement referenced above following an independent medical billing audit conducted via public federal pricing benchmarks (CMS Hospital Outpatient & Physician Fee Schedules).

Disputed Line Items:
${statement.items.map(item => item.issueType !== 'NONE' ? `- ${item.description} (${item.cptCode || 'Item'}): Billed $${item.originalPrice.toFixed(2)}. Federal benchmark/Fair market rate: $${item.auditedPrice.toFixed(2)} [Flagged as ${item.issueType}: ${item.explanation}]` : '').filter(Boolean).join('\n')}

Requested Actions:
1. Adjust account balance to reflect federal pricing benchmarks ($${totalAudited.toFixed(2)} total revised amount).
2. Provide a fully itemized tax invoice with Revenue Codes and CPT/HCPCS modifier descriptions.
3. Place this account on administrative pause pending dispute resolution.

Sincerely,
[PATIENT NAME]
Phone: ${phoneNumber || '[YOUR PHONE NUMBER]'}
${email ? `Email: ${email}` : ''}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(disputeLetterText);
    setCopiedLetter(true);
    setTimeout(() => setCopiedLetter(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] border border-neutral-200 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col">
        
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-neutral-100 px-6 py-5 flex items-center justify-between z-10">
          <div>
            <span className="font-mono text-xs text-neutral-400 uppercase tracking-wider block">
              AUTOMATED AUDIT REPORT
            </span>
            <h3 className="text-xl font-semibold text-[#1b1c1b]">
              {statement.hospitalName}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">

          {/* Alert Callout */}
          <div className="bg-[#f2efec] p-4 rounded-xl border border-neutral-200/70 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#1b1c1b]">
                Found ${statement.potentialSavings.toLocaleString('en-US', { minimumFractionDigits: 2 })} in Potential Savings
              </p>
              <p className="text-xs text-neutral-600 mt-0.5 leading-relaxed">
                {statement.items.filter(i => i.issueType !== 'NONE').length} line items on statement {statement.statementId} exceed regional Medicare / CMS pricing schedules or contain code mismatches.
              </p>
            </div>
          </div>

          {/* Statement Metadata */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-xs p-3.5 bg-neutral-50 rounded-xl border border-neutral-100">
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase">Statement ID</span>
              <span className="text-neutral-800 font-medium">{statement.statementId}</span>
            </div>
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase">Date of Service</span>
              <span className="text-neutral-800 font-medium">{statement.dateOfService}</span>
            </div>
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase">Audit Status</span>
              <span className="text-emerald-700 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Reviewed
              </span>
            </div>
          </div>

          {/* Line Item Audit Breakdown */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
              Line Item Analysis
            </h4>

            <div className="space-y-3">
              {statement.items.map((item) => (
                <div 
                  key={item.id} 
                  className="p-4 rounded-xl border border-neutral-200/80 bg-white space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#1b1c1b]">
                        {item.description}
                      </div>
                      <div className="font-mono text-xs text-neutral-400 mt-0.5">
                        {item.cptCode || item.category || 'Standard Charge'}
                      </div>
                    </div>

                    <div className="text-right">
                      {item.issueType !== 'NONE' && (
                        <div className="text-xs text-neutral-400 line-through font-mono">
                          ${item.originalPrice.toFixed(2)}
                        </div>
                      )}
                      <div className="text-sm font-semibold font-mono text-[#1b1c1b]">
                        ${item.auditedPrice.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  {item.explanation && (
                    <div className="text-xs text-neutral-600 bg-[#FCF9F7] p-2.5 rounded-lg border border-neutral-100 leading-relaxed font-normal">
                      <span className="font-semibold text-neutral-800">Audit Finding: </span>
                      {item.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Totals Summary */}
          <div className="border-t border-neutral-200 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-neutral-500">
              <span>Original Billed Total</span>
              <span className="font-mono">${totalOriginal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-neutral-500">
              <span>Fair Market Benchmark</span>
              <span className="font-mono">${totalAudited.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-[#1b1c1b] pt-2 border-t border-neutral-100">
              <span>Estimated Overcharge Savings</span>
              <span className="font-mono text-emerald-700">
                -${statement.potentialSavings.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Dispute Letter Generator */}
          <div className="border-t border-neutral-200 pt-4">
            <button
              onClick={() => setShowDisputeLetter(!showDisputeLetter)}
              className="w-full py-3 px-4 bg-neutral-900 text-white rounded-xl text-xs font-medium flex items-center justify-between hover:bg-black transition-colors"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-neutral-300" />
                <span>{showDisputeLetter ? 'Hide Hospital Dispute Letter' : 'Generate Formal Hospital Dispute Letter'}</span>
              </div>
              <ArrowRight className={`w-4 h-4 transition-transform ${showDisputeLetter ? 'rotate-90' : ''}`} />
            </button>

            {showDisputeLetter && (
              <div className="mt-3 p-4 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-700 font-mono">
                    Auto-Generated Hospital Dispute Notice
                  </span>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-1.5 text-xs bg-white border border-neutral-200 px-3 py-1.5 rounded-lg font-medium text-neutral-700 hover:bg-neutral-100 transition-colors"
                  >
                    {copiedLetter ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLetter ? 'Copied to Clipboard' : 'Copy Letter'}</span>
                  </button>
                </div>

                <pre className="font-mono text-[11px] text-neutral-700 bg-white p-3 rounded-lg border border-neutral-200 max-h-48 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                  {disputeLetterText}
                </pre>
              </div>
            )}
          </div>

        </div>

        {/* Footer actions */}
        <div className="sticky bottom-0 bg-white border-t border-neutral-100 px-6 py-4 flex items-center justify-between">
          <span className="text-xs text-neutral-500">
            {phoneNumber ? `SMS Notification setup for ${phoneNumber}` : 'Results audited securely'}
          </span>
          <button
            onClick={onClose}
            className="bg-[#05060B] text-white px-5 py-2 rounded-xl text-xs font-medium hover:bg-black transition-colors"
          >
            Close Report
          </button>
        </div>

      </div>
    </div>
  );
};
