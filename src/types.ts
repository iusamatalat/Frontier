// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Shared Types
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export interface HealthReading {
  label: string;
  value: string;
  unit: string;
  icon: string;
  status: 'normal' | 'review' | 'high' | 'info';
  statusLabel: string;
  comparison: string;
  sparkline: number[];
}

export interface MedicalDocument {
  id: string;
  name: string;
  category: string;
  size: string;
  date: string;
  status: 'uploaded' | 'uploading' | 'error';
  progress?: number;
}

export interface PatientInfo {
  fullName: string;
  dateOfBirth: string;
  age: number;
  gender: string;
  symptoms: string;
  symptomDate: string;
  conditions: string;
  allergies: string;
  currentMedication: string;
  previousProcedures: string;
  additionalInfo: string;
}

export interface Submission {
  id: string;
  reference: string;
  patientInfo: PatientInfo;
  healthReadings: HealthReading[];
  documents: MedicalDocument[];
  status: 'pending' | 'under_review' | 'reviewed' | 'completed';
  submittedAt: string;
  assignedDoctor: string;
  priority: 'routine' | 'review' | 'high' | 'follow-up';
  primaryConcern: string;
}

export interface Prescription {
  medicines: Medicine[];
  lifestyleGuidance: string[];
  followUpDate: string;
  followUpType: string;
  followUpTime: string;
  doctorNotes: string;
  assessment: string;
  observations: string;
  monitoring: string;
  additionalCare: string;
}

export interface Medicine {
  id: string;
  name: string;
  strength: string;
  route: string;
  dose: string;
  frequency: string;
  duration: string;
  mealInstruction: string;
  additionalInstruction: string;
}

export interface DoctorReview {
  submissionId: string;
  prescription: Prescription;
  reviewedAt: string;
  status: 'draft' | 'approved' | 'sent';
}

export type ConnectionStatus = 'idle' | 'searching' | 'connecting' | 'reading' | 'synced' | 'error';
export type SubmissionStep = 'connect' | 'review' | 'documents' | 'submit';
