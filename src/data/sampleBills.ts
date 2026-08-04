import { BillStatement, CaseStudy } from '../types';

export const defaultStatement: BillStatement = {
  statementId: 'STATEMENT #8492-A',
  dateOfService: 'Oct 14, 2023',
  hospitalName: 'Mercy General Hospital',
  items: [
    {
      id: '1',
      description: 'ER Level 4 Consultation',
      cptCode: 'CPT 99284',
      originalPrice: 2450.00,
      auditedPrice: 1100.00,
      issueType: 'UPCODED',
      explanation: 'Level 4 severity was billed for standard triage evaluation without critical care interventions. Federal fair market benchmark is $1,100.'
    },
    {
      id: '2',
      description: 'Comprehensive Metabolic Panel',
      cptCode: 'CPT 80053',
      originalPrice: 320.00,
      auditedPrice: 75.00,
      issueType: 'OVERCHARGE',
      explanation: 'Hospital markup exceeded regional medicare fee schedule cap by 426%.'
    },
    {
      id: '3',
      description: 'Ibuprofen 400mg',
      category: 'Pharmacy',
      originalPrice: 25.00,
      auditedPrice: 25.00,
      issueType: 'NONE',
      explanation: 'Standard OTC pharmacy charge.'
    }
  ],
  potentialSavings: 1422.00
};

export const additionalSampleBills: Record<string, BillStatement> = {
  er_visit: defaultStatement,
  knee_mri: {
    statementId: 'STATEMENT #9104-C',
    dateOfService: 'Nov 02, 2023',
    hospitalName: 'St. Jude Imaging Center',
    items: [
      {
        id: 'm1',
        description: 'MRI Knee Joint Without Contrast',
        cptCode: 'CPT 73721',
        originalPrice: 3100.00,
        auditedPrice: 650.00,
        issueType: 'OVERCHARGE',
        explanation: 'Facility charged 475% over CMS maximum allowable rate for outpatient non-contrast MRI.'
      },
      {
        id: 'm2',
        description: 'Radiologist Reading & Technical Fee',
        cptCode: 'CPT 73721-26',
        originalPrice: 650.00,
        auditedPrice: 180.00,
        issueType: 'UPCODED',
        explanation: 'Unbundled professional interpretation fee billed separately from facility charge.'
      }
    ],
    potentialSavings: 2920.00
  },
  lab_work: {
    statementId: 'STATEMENT #5582-B',
    dateOfService: 'Jan 19, 2024',
    hospitalName: 'Quest Diagnostics Regional',
    items: [
      {
        id: 'l1',
        description: 'Lipid Panel Routine',
        cptCode: 'CPT 80061',
        originalPrice: 195.00,
        auditedPrice: 42.00,
        issueType: 'OVERCHARGE',
        explanation: 'Out-of-network facility billing rate exceeding federal pricing caps.'
      },
      {
        id: 'l2',
        description: 'Routine Venipuncture Draw',
        cptCode: 'CPT 36415',
        originalPrice: 65.00,
        auditedPrice: 0.00,
        issueType: 'DUPLICATE',
        explanation: 'Venipuncture draw fee is included in primary panel authorization.'
      }
    ],
    potentialSavings: 218.00
  }
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'cs1',
    patientName: 'Sarah M.',
    location: 'Austin, TX',
    procedure: 'Emergency Room Visit for Severe Dehydration',
    originalBill: 5840.00,
    finalSavings: 3420.00,
    summary: 'Sarah received a $5,840 bill after a 2-hour ER visit. FairBill discovered an unbundled IV hydration line item and an upcoded Level 5 complexity charge.',
    flaggedErrors: ['Level 5 ER Upcoding (CPT 99285)', 'Duplicate IV Infusion Fee (CPT 96360)']
  },
  {
    id: 'cs2',
    patientName: 'Marcus T.',
    location: 'Denver, CO',
    procedure: 'Outpatient Knee Arthroscopy',
    originalBill: 14200.00,
    finalSavings: 6850.00,
    summary: 'Marcus was billed separate facility fees for surgical tray supplies that were legally required to be bundled into the ambulatory surgical code.',
    flaggedErrors: ['Unbundled Surgical Tray (CPT A4649)', 'Overcharged Operating Room Minutes']
  },
  {
    id: 'cs3',
    patientName: 'Elena R.',
    location: 'Chicago, IL',
    procedure: 'Routine Diagnostic CT Scan',
    originalBill: 3950.00,
    finalSavings: 2700.00,
    summary: 'Hospital billed for contrast dye materials that were documented as non-administered in the patient clinical chart notes.',
    flaggedErrors: ['Ghost Charge for Contrast Agent (CPT Q9967)', 'Facility Overhead Overcharge']
  }
];
