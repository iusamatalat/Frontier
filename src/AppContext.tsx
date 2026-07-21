// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Application State Context
// Provides connected dummy state across all pages
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Submission, DoctorReview } from './types';
import { PATIENT_QUEUE, DEFAULT_PRESCRIPTION } from './data';

interface AppState {
  submissions: Submission[];
  doctorReviews: DoctorReview[];
  patientSubmitted: boolean;
  doctorReviewed: boolean;
  setPatientSubmitted: (v: boolean) => void;
  setDoctorReviewed: (v: boolean) => void;
  addDoctorReview: (review: DoctorReview) => void;
  updateSubmissionStatus: (id: string, status: Submission['status']) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [submissions, setSubmissions] = useState<Submission[]>(PATIENT_QUEUE);
  const [doctorReviews, setDoctorReviews] = useState<DoctorReview[]>([
    {
      submissionId: 'sub-1',
      prescription: DEFAULT_PRESCRIPTION,
      reviewedAt: '21 July 2026, 14:30',
      status: 'approved'
    }
  ]);
  const [patientSubmitted, setPatientSubmitted] = useState(true);
  const [doctorReviewed, setDoctorReviewed] = useState(true);

  const addDoctorReview = (review: DoctorReview) => {
    setDoctorReviews(prev => [...prev, review]);
  };

  const updateSubmissionStatus = (id: string, status: Submission['status']) => {
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  return (
    <AppContext.Provider value={{
      submissions, doctorReviews, patientSubmitted, doctorReviewed,
      setPatientSubmitted, setDoctorReviewed, addDoctorReview, updateSubmissionStatus
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
}
