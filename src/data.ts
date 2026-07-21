// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Dummy Data & Constants
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import type { HealthReading, MedicalDocument, PatientInfo, Submission, Medicine, Prescription } from './types';

export const HEALTH_READINGS: HealthReading[] = [
  {
    label: 'Heart Rate', value: '74', unit: 'BPM', icon: 'heart',
    status: 'normal', statusLabel: 'Within usual range', comparison: '−2 from avg',
    sparkline: [72, 74, 71, 76, 73, 74, 72, 75, 74, 73, 74, 72]
  },
  {
    label: 'Blood Pressure', value: '118/78', unit: 'mmHg', icon: 'bloodPressure',
    status: 'normal', statusLabel: 'Stable', comparison: 'No change',
    sparkline: [116, 118, 120, 117, 119, 118, 121, 118, 117, 119, 118, 120]
  },
  {
    label: 'Blood Oxygen', value: '98', unit: '%', icon: 'oxygen',
    status: 'normal', statusLabel: 'Within usual range', comparison: '+1 from avg',
    sparkline: [97, 98, 97, 98, 99, 98, 97, 98, 98, 99, 98, 97]
  },
  {
    label: 'Temperature', value: '36.7', unit: '°C', icon: 'temperature',
    status: 'normal', statusLabel: 'Stable', comparison: 'Normal',
    sparkline: [36.5, 36.6, 36.8, 36.7, 36.6, 36.7, 36.8, 36.7, 36.5, 36.7, 36.6, 36.7]
  },
  {
    label: 'Sleep', value: '7h 18m', unit: '', icon: 'sleep',
    status: 'normal', statusLabel: 'Within usual range', comparison: '+12m from avg',
    sparkline: [6.5, 7.2, 7.0, 6.8, 7.5, 7.3, 6.9, 7.1, 7.4, 7.3, 7.0, 7.3]
  },
  {
    label: 'Daily Steps', value: '8,420', unit: '', icon: 'steps',
    status: 'normal', statusLabel: 'Stable', comparison: '−180 from avg',
    sparkline: [7800, 8200, 8500, 8100, 8600, 8420, 7900, 8300, 8700, 8420, 8100, 8420]
  },
  {
    label: 'Respiratory Rate', value: '15', unit: '/min', icon: 'respiratory',
    status: 'normal', statusLabel: 'Within usual range', comparison: 'Stable',
    sparkline: [14, 15, 15, 16, 15, 14, 15, 15, 16, 15, 14, 15]
  },
  {
    label: 'Stress Reading', value: 'Moderate', unit: '', icon: 'stress',
    status: 'review', statusLabel: 'Slight variation', comparison: 'Review recommended',
    sparkline: [3, 4, 5, 4, 6, 5, 4, 5, 6, 5, 4, 5]
  }
];

export const DUMMY_DOCUMENTS: MedicalDocument[] = [
  { id: 'doc-1', name: 'Blood-Panel-April.pdf', category: 'Blood test', size: '2.4 MB', date: '14 Apr 2026', status: 'uploaded' },
  { id: 'doc-2', name: 'Previous-Prescription.pdf', category: 'Previous prescription', size: '1.1 MB', date: '28 Mar 2026', status: 'uploaded' },
  { id: 'doc-3', name: 'Cardiology-Notes.pdf', category: 'Medical history', size: '3.8 MB', date: '02 Feb 2026', status: 'uploaded' }
];

export const DEFAULT_PATIENT: PatientInfo = {
  fullName: 'Jordan Mercer',
  dateOfBirth: '15 March 1984',
  age: 42,
  gender: 'Male',
  symptoms: 'Occasional dizziness, fatigue and elevated evening blood-pressure readings.',
  symptomDate: '08 July 2026',
  conditions: 'None reported',
  allergies: 'Penicillin',
  currentMedication: 'None reported',
  previousProcedures: 'None reported',
  additionalInfo: 'Readings have been slightly elevated in the evenings over the past two weeks. No recent changes to diet or activity level.'
};

export const DUMMY_MEDICINES: Medicine[] = [
  {
    id: 'med-1', name: 'Amlodipine', strength: '5 mg', route: 'Oral',
    dose: 'One tablet', frequency: 'Once daily', duration: '14 days',
    mealInstruction: 'After breakfast',
    additionalInstruction: 'Monitor blood pressure readings during this period.'
  },
  {
    id: 'med-2', name: 'Vitamin D3', strength: '1000 IU', route: 'Oral',
    dose: 'One capsule', frequency: 'Once weekly', duration: 'Four weeks',
    mealInstruction: 'After a meal',
    additionalInstruction: 'Continue as directed.'
  }
];

export const MEDICINE_CATALOGUE = [
  'Amlodipine 5 mg', 'Paracetamol 500 mg', 'Omeprazole 20 mg',
  'Cetirizine 10 mg', 'Vitamin D3 1000 IU', 'Metformin 500 mg',
  'Lisinopril 10 mg', 'Atorvastatin 20 mg'
];

export const DEFAULT_PRESCRIPTION: Prescription = {
  medicines: DUMMY_MEDICINES,
  lifestyleGuidance: [
    'Maintain hydration',
    'Reduce excessive sodium',
    'Keep a consistent sleep schedule',
    'Continue appropriate light activity',
    'Record blood pressure regularly',
    'Follow the clinician\'s instructions'
  ],
  followUpDate: '5 August 2026',
  followUpType: 'Online review',
  followUpTime: '4:30 PM',
  doctorNotes: 'Patient presents with mild symptoms consistent with early-stage blood pressure variation. No immediate concern but continued monitoring is recommended.',
  assessment: 'Your submitted readings are generally stable. A small variation was noted in your evening blood-pressure pattern. Continue monitoring your readings and follow the instructions below.',
  observations: 'Evening blood-pressure readings show a mild upward trend over the past fourteen days. Heart rate and oxygen levels remain within expected range. Sleep patterns are adequate.',
  monitoring: 'Continue recording blood-pressure readings twice daily — morning and evening. Note any episodes of dizziness or fatigue and bring these records to the follow-up.',
  additionalCare: 'If dizziness becomes frequent or severe, or if blood-pressure readings consistently exceed 140/90 mmHg, contact your clinician before the scheduled follow-up.'
};

export const PATIENT_QUEUE: Submission[] = [
  {
    id: 'sub-1', reference: 'FTM-2048-26',
    patientInfo: DEFAULT_PATIENT,
    healthReadings: HEALTH_READINGS,
    documents: DUMMY_DOCUMENTS,
    status: 'pending', submittedAt: '21 Jul 2026, 09:14',
    assignedDoctor: 'Dr. Maya Vega',
    priority: 'review',
    primaryConcern: 'Dizziness and elevated blood pressure'
  },
  {
    id: 'sub-2', reference: 'FTM-2051-26',
    patientInfo: { ...DEFAULT_PATIENT, fullName: 'Priya Chicano', age: 35, gender: 'Female', dateOfBirth: '22 Sep 1990', symptoms: 'Persistent fatigue over four weeks. No improvement with rest.', allergies: 'None', currentMedication: 'Iron supplement' },
    healthReadings: HEALTH_READINGS,
    documents: [DUMMY_DOCUMENTS[0]],
    status: 'pending', submittedAt: '21 Jul 2026, 10:32',
    assignedDoctor: 'Dr. Maya Vega',
    priority: 'routine',
    primaryConcern: 'Persistent fatigue'
  },
  {
    id: 'sub-3', reference: 'FTM-2053-26',
    patientInfo: { ...DEFAULT_PATIENT, fullName: 'Daniel Cho', age: 58, gender: 'Male', dateOfBirth: '04 Jan 1968', symptoms: 'Irregular resting heart rate detected by health band over three days.', allergies: 'Aspirin', currentMedication: 'Metoprolol 25 mg' },
    healthReadings: HEALTH_READINGS.map(r => r.label === 'Heart Rate' ? { ...r, value: '92', status: 'high' as const, statusLabel: 'Review recommended', comparison: '+14 from avg' } : r),
    documents: DUMMY_DOCUMENTS,
    status: 'pending', submittedAt: '21 Jul 2026, 11:08',
    assignedDoctor: 'Dr. Maya Vega',
    priority: 'high',
    primaryConcern: 'Irregular resting heart rate'
  },
  {
    id: 'sub-4', reference: 'FTM-2055-26',
    patientInfo: { ...DEFAULT_PATIENT, fullName: 'Marie Silva', age: 29, gender: 'Female', dateOfBirth: '17 Nov 1996', symptoms: 'Sleep disruption and elevated stress readings for two weeks.', allergies: 'None', currentMedication: 'None reported' },
    healthReadings: HEALTH_READINGS.map(r => r.label === 'Stress Reading' ? { ...r, value: 'Elevated', status: 'review' as const } : r),
    documents: [DUMMY_DOCUMENTS[0], DUMMY_DOCUMENTS[2]],
    status: 'completed', submittedAt: '19 Jul 2026, 14:22',
    assignedDoctor: 'Dr. Maya Vega',
    priority: 'follow-up',
    primaryConcern: 'Sleep disruption and stress'
  },
  {
    id: 'sub-5', reference: 'FTM-2057-26',
    patientInfo: { ...DEFAULT_PATIENT, fullName: 'Fiona Farrell', age: 67, gender: 'Female', dateOfBirth: '03 Aug 1958', symptoms: 'Routine medication review requested. No new symptoms.', allergies: 'Sulfa drugs', currentMedication: 'Amlodipine 5 mg, Atorvastatin 20 mg' },
    healthReadings: HEALTH_READINGS,
    documents: DUMMY_DOCUMENTS,
    status: 'pending', submittedAt: '20 Jul 2026, 16:45',
    assignedDoctor: 'Dr. Maya Vega',
    priority: 'routine',
    primaryConcern: 'Medication review'
  }
];

export const TREND_DATA = {
  heartRate: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [72, 74, 71, 76, 73, 74, 72],
    rangeHigh: 100,
    rangeLow: 60
  },
  bloodPressure: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    systolic: [116, 118, 120, 117, 122, 118, 121],
    diastolic: [76, 78, 80, 77, 82, 78, 80],
    rangeHigh: 120,
    rangeLow: 70
  },
  oxygen: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [97, 98, 97, 98, 99, 98, 97],
    rangeHigh: 100,
    rangeLow: 95
  },
  sleep: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [6.5, 7.2, 7.0, 6.8, 7.5, 7.3, 6.9],
    rangeHigh: 9,
    rangeLow: 7
  }
};

export const LIFESTYLE_GUIDANCE = [
  { icon: 'hydration', title: 'Maintain hydration', description: 'Drink adequate water throughout the day.' },
  { icon: 'sodium', title: 'Reduce excessive sodium', description: 'Limit processed foods and added salt.' },
  { icon: 'sleep', title: 'Keep a consistent sleep schedule', description: 'Aim for 7–9 hours of sleep each night.' },
  { icon: 'activity', title: 'Continue appropriate light activity', description: 'Regular walking or gentle exercise.' },
  { icon: 'monitor', title: 'Record blood pressure regularly', description: 'Twice daily — morning and evening.' },
  { icon: 'followInstructions', title: 'Follow the clinician\'s instructions', description: 'Adhere to prescribed medication and guidance.' }
];
