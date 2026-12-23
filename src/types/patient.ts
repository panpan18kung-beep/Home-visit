export type NavTab = 'registry' | 'profile' | 'visit' | 'dashboard';

export type RiskTag = 'Warfarin' | 'Insulin' | 'Palliative' | 'High-Alert Drugs' | 'Polypharmacy';

export type FilterTag = 'ทั้งหมด' | 'Warfarin' | 'Insulin' | 'Palliative';

export type DrpCategory =
  | 'Non-adherence'
  | 'ADR'
  | 'Drug Interaction'
  | 'ใช้ยาผิดเทคนิค'
  | 'ยาสมุนไพร/ยาชุด';

export interface MedicationItem {
  id: string;
  name: string;
  dosage: string;
  schedule: string;
  highAlert?: boolean;
  note?: string;
}

export interface TeamComment {
  id: string;
  author: string;
  role: string;
  timestamp: string;
  message: string;
}

export interface VisitRecord {
  id: string;
  date: string;
  clinician: string;
  sbp: number;
  dbp: number;
  dtx: number | null;
  inr: number | null;
  adherence: number;
  drps: DrpCategory[];
  soap: string;
  summary: string;
  resolved: boolean;
}

export interface Patient {
  hn: string;
  name: string;
  age: number;
  avatar: string;
  risks: RiskTag[];
  allergy: string;
  hasAllergy: boolean;
  conditions: string;
  coverage: string;
  caregiver: string;
  address: string;
  coords: string;
  lastVisit: string;
  lastSummary: string;
  redFlagReason?: string;
  teamComments: TeamComment[];
  medications: MedicationItem[];
  visits: VisitRecord[];
}

export interface VisitDraft {
  date: string;
  sbp: string;
  dbp: string;
  dtx: string;
  inr: string;
  adherence: string;
  drps: DrpCategory[];
  soap: string;
}

export const DRP_OPTIONS: DrpCategory[] = [
  'Non-adherence',
  'ADR',
  'Drug Interaction',
  'ใช้ยาผิดเทคนิค',
  'ยาสมุนไพร/ยาชุด',
];

export const FILTER_TAGS: FilterTag[] = ['ทั้งหมด', 'Warfarin', 'Insulin', 'Palliative'];

export const ALL_RISK_TAGS: RiskTag[] = [
  'Warfarin',
  'Insulin',
  'Palliative',
  'High-Alert Drugs',
  'Polypharmacy',
];
