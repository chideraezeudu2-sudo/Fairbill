import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, Check, AlertCircle, Sparkles, X } from 'lucide-react';
import { BillStatement } from '../types';
import { defaultStatement, additionalSampleBills } from '../data/sampleBills';

interface GetStartedSectionProps {
  onAuditSubmit: (statement: BillStatement, phone: string, email: string) => void;
}

export const GetStartedSection: React.FC<GetStartedSectionProps> = ({ onAuditSubmit }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedSampleKey, setSelectedSampleKey] = useState<string>('er_visit');
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        setErrorMsg('File size exceeds 10MB limit.');
        return;
      }
      setSelectedFile(file);
      setErrorMsg('');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.size > 10 * 1024 * 1024) {
        setErrorMsg('File size exceeds 10MB limit.');
        return;
      }
      setSelectedFile(file);
      setErrorMsg('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please confirm your consent to receive text messages for audit results.');
      return;
    }

    if (!phoneNumber.trim()) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    setErrorMsg('');
    setIsAnalyzing(true);

    // Simulate real-time automated audit scan analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      const statementToUse: BillStatement = selectedFile 
        ? {
            statementId: `STATEMENT #${Math.floor(1000 + Math.random() * 9000)}-U`,
            dateOfService: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            hospitalName: selectedFile.name.replace(/\.[^/.]+$/, "") + ' (Uploaded Bill)',
            items: [
              {
                id: 'u1',
                description: 'Emergency Room Evaluation Level 4',
                cptCode: 'CPT 99284',
                originalPrice: 2850.00,
                auditedPrice: 1200.00,
                issueType: 'UPCODED',
                explanation: 'Hospital billed Level 4 intervention for standard non-critical triage.'
              },
              {
                id: 'u2',
                description: 'CT Scan Head/Brain Without Contrast',
                cptCode: 'CPT 70450',
                originalPrice: 1980.00,
                auditedPrice: 420.00,
                issueType: 'OVERCHARGE',
                explanation: 'Price markup exceeds CMS regional fee schedule benchmark.'
              },
              {
                id: 'u3',
                description: 'Intravenous Hydration Therapy 1 hr',
                cptCode: 'CPT 96360',
                originalPrice: 450.00,
                auditedPrice: 110.00,
                issueType: 'OVERCHARGE',
                explanation: 'Standard saline IV charge marked up 300% above Medicare rate.'
              }
            ],
            potentialSavings: 3550.00
          }
        : (additionalSampleBills[selectedSampleKey] || defaultStatement);

      onAuditSubmit(statementToUse, phoneNumber, email);
    }, 1500);
  };

  return (
    <section id="get-started-section" className="py-16 md:py-20 px-4 bg-[#FCF9F7]">
      <div className="max-w-[560px] mx-auto bg-white rounded-[24px] md:rounded-[28px] border border-neutral-200/80 p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.03)] text-center transition-all">
        
        {/* Title & Subtitle */}
        <h2 className="text-3xl font-semibold text-[#1b1c1b] tracking-tight">
          Get Started
        </h2>
        <p className="text-sm text-neutral-500 mt-1 mb-6 font-normal">
          Upload your bill and we'll text you the results.
        </p>

        {errorMsg && (
          <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          
          {/* File Upload Zone */}
          <div>
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              className="hidden" 
              id="file-upload-input"
            />

            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-[16px] p-7 text-center transition-all cursor-pointer relative ${
                isDragOver
                  ? 'border-black bg-[#FCF9F7]'
                  : selectedFile
                  ? 'border-neutral-400 bg-neutral-50'
                  : 'border-neutral-300/80 bg-[#FCF9F7]/40 hover:bg-[#FCF9F7]'
              }`}
            >
              {selectedFile ? (
                <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-neutral-200">
                  <div className="flex items-center gap-2.5 truncate">
                    <FileText className="w-5 h-5 text-neutral-700 shrink-0" />
                    <div className="truncate text-left">
                      <p className="text-xs font-medium text-neutral-800 truncate">{selectedFile.name}</p>
                      <p className="text-[10px] text-neutral-400 font-mono">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFile(null);
                    }}
                    className="p-1 hover:bg-neutral-100 rounded text-neutral-500 hover:text-black"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-neutral-500 mb-2">
                    <UploadCloud className="w-8 h-8 stroke-[1.5]" />
                  </div>
                  <p className="text-sm font-medium text-[#1b1c1b]">
                    Click to upload or drag and drop
                  </p>
                  <p className="font-mono text-xs text-neutral-400 mt-1">
                    PDF, JPG, or PNG (max. 10MB)
                  </p>
                </div>
              )}
            </div>

            {/* Quick Sample Selector for immediate demo testing */}
            {!selectedFile && (
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                <span>Or test with a sample bill:</span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSampleKey('er_visit')}
                    className={`px-2 py-0.5 rounded ${selectedSampleKey === 'er_visit' ? 'bg-neutral-800 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
                  >
                    ER Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSampleKey('knee_mri')}
                    className={`px-2 py-0.5 rounded ${selectedSampleKey === 'knee_mri' ? 'bg-neutral-800 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
                  >
                    MRI
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSampleKey('lab_work')}
                    className={`px-2 py-0.5 rounded ${selectedSampleKey === 'lab_work' ? 'bg-neutral-800 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}
                  >
                    Labs
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Form Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone input */}
            <div>
              <label htmlFor="phone-input" className="block text-xs font-medium text-neutral-700 mb-1">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="phone-input"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="(555) 000-0000"
                required
                className="w-full rounded-[12px] border border-neutral-200/90 bg-[#FCF9F7]/40 px-3.5 py-2.5 text-sm font-normal text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:bg-white transition-all"
              />
            </div>

            {/* Email input */}
            <div>
              <label htmlFor="email-input" className="block text-xs font-medium text-neutral-700 mb-1">
                Email <span className="text-neutral-400 font-normal">(Optional)</span>
              </label>
              <input
                id="email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-[12px] border border-neutral-200/90 bg-[#FCF9F7]/40 px-3.5 py-2.5 text-sm font-normal text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-black focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Consent Checkbox */}
          <div className="flex items-start gap-2.5 pt-1">
            <input
              id="consent-checkbox"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-neutral-300 text-black focus:ring-black accent-black cursor-pointer shrink-0"
            />
            <label htmlFor="consent-checkbox" className="font-mono text-[11px] leading-relaxed text-neutral-500 cursor-pointer select-none">
              I consent to receive text messages from FairBill regarding my audit results. Msg & data rates may apply. Reply STOP to cancel.
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isAnalyzing}
            id="get-my-results-btn"
            className="w-full bg-[#05060B] text-white py-3.5 rounded-[12px] font-medium text-sm hover:bg-black/90 active:scale-[0.99] transition-all cursor-pointer shadow-xs disabled:opacity-75 flex items-center justify-center gap-2 mt-2"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Auditing Hospital Bill...</span>
              </>
            ) : (
              <span>Get My Results</span>
            )}
          </button>

        </form>
      </div>
    </section>
  );
};
