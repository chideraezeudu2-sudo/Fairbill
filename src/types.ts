export interface BillItem {
  id: string;
  description: string;
  cptCode?: string;
  category?: string;
  originalPrice: number;
  auditedPrice: number;
  issueType: 'UPCODED' | 'OVERCHARGE' | 'DUPLICATE' | 'NONE';
  explanation?: string;
}

export interface BillStatement {
  statementId: string;
  dateOfService: string;
  hospitalName: string;
  items: BillItem[];
  potentialSavings: number;
}

export interface CaseStudy {
  id: string;
  patientName: string;
  location: string;
  procedure: string;
  originalBill: number;
  finalSavings: number;
  summary: string;
  flaggedErrors: string[];
}
