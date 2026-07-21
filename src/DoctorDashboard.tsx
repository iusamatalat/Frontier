// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Page 2: Doctor Review Workspace
// Route: /doctor/dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useState } from 'react';
import { AppLayout } from './Layout';
import { useAppState } from './AppContext';
import {
  DuoIcon, CheckIcon, CloseIcon, AIIcon,
  DocumentIcon, SecurityIcon
} from './Icons';
import { TrendChart } from './Charts';
import { TREND_DATA, DUMMY_MEDICINES, MEDICINE_CATALOGUE, DEFAULT_PRESCRIPTION } from './data';
import type { Medicine } from './types';

const FILTER_TABS = ['All', 'New', 'High priority', 'Under review', 'Completed', 'Follow-up'];

const AI_STAGES = [
  'Organising submitted data…',
  'Reviewing available readings…',
  'Summarising uploaded reports…',
  'Identifying missing information…',
  'Preparing a clinical draft…'
];

export function DoctorDashboardPage() {
  const { submissions } = useAppState();
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Submission | null>(null);
  const [showAIDrawer, setShowAIDrawer] = useState(false);
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [approvalChecked, setApprovalChecked] = useState(false);
  const [clinicalNotes, setClinicalNotes] = useState('');
  const [medicines, setMedicines] = useState<Medicine[]>(DUMMY_MEDICINES);
  const [showDocViewer, setShowDocViewer] = useState(false);
  const [aiStage, setAIStage] = useState(-1);
  const [aiComplete, setAIComplete] = useState(false);
  const [trendTab, setTrendTab] = useState('heartRate');
  const [approvalSent, setApprovalSent] = useState(false);

  const filtered = submissions.filter(s => {
    if (activeFilter === 'New') return s.status === 'pending';
    if (activeFilter === 'High priority') return s.priority === 'high';
    if (activeFilter === 'Under review') return s.status === 'under_review';
    if (activeFilter === 'Completed') return s.status === 'completed';
    if (activeFilter === 'Follow-up') return s.priority === 'follow-up';
    return true;
  }).filter(s => {
    if (!searchQuery) return true;
    return s.patientInfo.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.reference.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const stats = [
    { label: 'New submissions', value: '18', icon: 'document', color: '#0D717B' },
    { label: 'High priority', value: '4', icon: 'heart', color: '#C4563A' },
    { label: 'Reviewed today', value: '12', icon: 'prescription', color: '#2A9D8F' },
    { label: 'Follow-ups due', value: '7', icon: 'calendar', color: '#C4962C' },
  ];

  const generateAIDraft = () => {
    setAIStage(0);
    setAIComplete(false);
    const timers = AI_STAGES.map((_, i) =>
      setTimeout(() => {
        setAIStage(i);
        if (i === AI_STAGES.length - 1) {
          setTimeout(() => setAIComplete(true), 600);
        }
      }, (i + 1) * 800)
    );
    return () => timers.forEach(clearTimeout);
  };

  const addMedicine = () => {
    setMedicines(prev => [...prev, {
      id: `med-${Date.now()}`, name: '', strength: '', route: 'Oral',
      dose: '', frequency: '', duration: '', mealInstruction: '', additionalInstruction: ''
    }]);
  };

  const updateMedicine = (id: string, field: keyof Medicine, value: string) => {
    setMedicines(prev => prev.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const removeMedicine = (id: string) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
  };

  const handleApprove = () => {
    setApprovalSent(true);
    setTimeout(() => {
      setShowApprovalModal(false);
      setSelectedPatient(null);
      setApprovalSent(false);
    }, 2000);
  };

  const priorityMap: Record<string, { label: string; className: string }> = {
    routine: { label: 'Routine', className: 'status-normal' },
    review: { label: 'Review', className: 'status-review' },
    high: { label: 'High', className: 'status-high' },
    'follow-up': { label: 'Follow-up', className: 'status-info' },
  };

  const statusMap: Record<string, { label: string; className: string }> = {
    pending: { label: 'Pending', className: 'status-review' },
    under_review: { label: 'Under review', className: 'status-info' },
    reviewed: { label: 'Reviewed', className: 'status-completed' },
    completed: { label: 'Completed', className: 'status-completed' },
  };

  return (
    <AppLayout variant="doctor" userName="Dr. Maya Vega" userInitials="MV" pageTitle="Dashboard" breadcrumbs={['Frontier Telemed', 'Doctor Portal']}>

      {/* ── Page Header ── */}
      {!selectedPatient && (
        <>
          <div className="page-header">
            <h1 style={{ fontFamily: "'Fraunces', Georgia, serif", fontSize: 32, fontWeight: 300, color: '#011A24', marginBottom: 8, lineHeight: 1.2 }}>
              Good morning, Dr. Vega.
            </h1>
            <p className="page-header-subtitle">Three patient records require your attention.</p>
          </div>

          {/* Disclaimer */}
          <div className="disclaimer-banner" style={{ marginBottom: 24 }}>
            <span className="disclaimer-banner-icon">
              <SecurityIcon size={16} primaryColor="#E8A48F" secondaryColor="rgba(232,164,143,0.2)" />
            </span>
            Demonstration clinical workspace. All patient data, prescriptions, and medical content are simulated.
          </div>

          {/* ── Stats Cards ── */}
          <div className="grid-4" style={{ marginBottom: 32 }}>
            {stats.map((stat, i) => (
              <div key={stat.label} className="card" style={{ 
                animation: `fadeInUp 300ms both ${i * 80}ms`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '24px 28px'
              }}>
                <div style={{ 
                  fontFamily: "'JetBrains Mono', monospace", 
                  fontSize: 44, 
                  fontWeight: 500, 
                  color: '#FFFFFF',
                  lineHeight: 1
                }}>
                  {stat.value}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
                  <div style={{ 
                    width: 36, height: 36, borderRadius: 8, 
                    background: `${stat.color}15`, 
                    display: 'flex', alignItems: 'center', justifyContent: 'center' 
                  }}>
                    <DuoIcon name={stat.icon} size={18} primaryColor={stat.color} secondaryColor={`${stat.color}40`} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)', textAlign: 'right' }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Patient Queue ── */}
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">Patient queue</h2>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary btn-sm">Export</button>
              </div>
            </div>

            {/* Filters & Search */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
              <div className="tabs">
                {FILTER_TABS.map(f => (
                  <button key={f} className={`tab ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>
                    {f}
                  </button>
                ))}
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
                <input
                  className="form-input"
                  placeholder="Search patients…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{ width: 220, padding: '8px 16px', fontSize: 13 }}
                />
              </div>
            </div>

            {/* Table */}
            <div className="data-table-container" style={{ animation: 'fadeInUp 300ms both 200ms' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Submission ID</th>
                    <th>Primary concern</th>
                    <th>Submitted</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((patient, i) => {
                    const p = priorityMap[patient.priority];
                    const s = statusMap[patient.status];
                    return (
                      <tr key={patient.id} style={{ animation: `fadeInUp 250ms both ${i * 60}ms` }}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{
                              width: 36, height: 36, borderRadius: '50%', background: '#0D717B',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: 'white', fontSize: 13, fontWeight: 600
                            }}>
                              {patient.patientInfo.fullName.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <div style={{ fontWeight: 500 }}>{patient.patientInfo.fullName}</div>
                              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Age {patient.patientInfo.age}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
                            {patient.reference}
                          </span>
                        </td>
                        <td style={{ maxWidth: 200 }}>{patient.primaryConcern}</td>
                        <td>
                          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
                            {patient.submittedAt}
                          </span>
                        </td>
                        <td>
                          <span className={`status-chip ${p.className}`}>
                            <span className="status-chip-dot" />
                            {p.label}
                          </span>
                        </td>
                        <td>
                          <span className={`status-chip ${s.className}`}>
                            <span className="status-chip-dot" />
                            {s.label}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-ghost btn-sm" onClick={() => setSelectedPatient(patient)}>
                            Open
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {/* Pagination */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 20px', borderTop: '1px solid #EDF2F4', fontSize: 13, color: '#8FA3AD'
              }}>
                <span>Showing {filtered.length} of {submissions.length} records</span>
                <div style={{ display: 'flex', gap: 4 }}>
                  {[1, 2, 3].map(p => (
                    <button key={p} className={`btn btn-sm ${p === 1 ? 'btn-primary' : 'btn-ghost'}`}
                      style={{ minWidth: 32, padding: '4px 8px' }}>{p}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ══════ SELECTED PATIENT WORKSPACE ══════ */}
      {selectedPatient && (
        <div style={{ animation: 'fadeInUp 350ms both' }}>
          {/* Back navigation */}
          <button className="btn btn-ghost" style={{ marginBottom: 16 }} onClick={() => setSelectedPatient(null)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            Back to queue
          </button>

          {/* Patient Header */}
          <div className="card" style={{
            display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24,
            padding: 20
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%', background: '#0D717B',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: 18, fontWeight: 600
            }}>
              {selectedPatient.patientInfo.fullName.split(' ').map(n => n[0]).join('')}
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: 20, fontWeight: 600, color: '#FFFFFF' }}>{selectedPatient.patientInfo.fullName}</h2>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', display: 'flex', gap: 16, marginTop: 2 }}>
                <span>Age {selectedPatient.patientInfo.age}</span>
                <span>·</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{selectedPatient.reference}</span>
                <span>·</span>
                <span>Submitted {selectedPatient.submittedAt}</span>
              </div>
            </div>
            <span className={`status-chip ${priorityMap[selectedPatient.priority].className}`}>
              <span className="status-chip-dot" />
              {priorityMap[selectedPatient.priority].label} priority
            </span>
          </div>

          {/* Three-Column Workspace */}
          <div className="workspace-3col">
            {/* ── LEFT COLUMN: Patient Overview ── */}
            <div className="workspace-col workspace-col-scroll">
              <div className="card" style={{ padding: 20 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Patient overview</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <InfoRow label="Full name" value={selectedPatient.patientInfo.fullName} />
                  <InfoRow label="Date of birth" value={selectedPatient.patientInfo.dateOfBirth} />
                  <InfoRow label="Gender" value={selectedPatient.patientInfo.gender} />
                  <InfoRow label="Submission ID" value={selectedPatient.reference} mono />
                  <InfoRow label="Allergies" value={selectedPatient.patientInfo.allergies} highlight />
                  <InfoRow label="Existing conditions" value={selectedPatient.patientInfo.conditions} />
                  <InfoRow label="Current medication" value={selectedPatient.patientInfo.currentMedication} />
                </div>
              </div>

              {/* Submission Timeline */}
              <div className="card" style={{ padding: 20 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Timeline</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                  <TimelineItem time="09:14" label="Submission received" active />
                  <TimelineItem time="09:14" label="Device data synchronised" />
                  <TimelineItem time="09:12" label="Documents uploaded (3)" />
                  <TimelineItem time="09:10" label="Band connected" />
                </div>
              </div>
            </div>

            {/* ── CENTRE COLUMN: Clinical Information ── */}
            <div className="workspace-col workspace-col-scroll">
              {/* Symptoms */}
              <div className="card" style={{ padding: 20 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Primary symptoms</h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>{selectedPatient.patientInfo.symptoms}</p>
                {selectedPatient.patientInfo.additionalInfo && (
                  <div style={{ marginTop: 12, padding: 12, background: 'rgba(255,255,255,0.05)', borderRadius: 10, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                    <strong style={{ color: '#FFFFFF' }}>Additional notes:</strong> {selectedPatient.patientInfo.additionalInfo}
                  </div>
                )}
              </div>

              {/* Health Band Summary */}
              <div className="card" style={{ padding: 20 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Health-band summary</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {selectedPatient.healthReadings.slice(0, 6).map(r => (
                    <div key={r.label} style={{
                      padding: 12, background: 'rgba(255,255,255,0.05)', borderRadius: 12,
                      display: 'flex', alignItems: 'center', gap: 10
                    }}>
                      <DuoIcon name={r.icon} size={18} />
                      <div>
                        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{r.label}</div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 500, color: '#FFFFFF' }}>
                          {r.value} <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{r.unit}</span>
                        </div>
                      </div>
                      <span className={`status-chip status-${r.status}`} style={{ marginLeft: 'auto', padding: '2px 6px', fontSize: 10 }}>
                        <span className="status-chip-dot" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Health Trend */}
              <div className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600 }}>Health trends</h3>
                  <div className="tabs" style={{ display: 'inline-flex' }}>
                    {['heartRate', 'bloodPressure', 'oxygen'].map(t => (
                      <button key={t} className={`tab ${trendTab === t ? 'active' : ''}`}
                        onClick={() => setTrendTab(t)} style={{ fontSize: 12, padding: '4px 10px' }}>
                        {t === 'heartRate' ? 'Heart' : t === 'bloodPressure' ? 'BP' : 'O₂'}
                      </button>
                    ))}
                  </div>
                </div>
                <TrendChart data={TREND_DATA[trendTab as keyof typeof TREND_DATA]} activeTab={trendTab} height={180} />
              </div>

              {/* Documents */}
              <div className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600 }}>Uploaded documents</h3>
                  <span style={{ fontSize: 12, color: '#8FA3AD' }}>{selectedPatient.documents.length} files</span>
                </div>
                {selectedPatient.documents.map(doc => (
                  <div key={doc.id} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                    borderBottom: '1px solid #F6F8F9'
                  }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(13,113,123,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <DocumentIcon size={16} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{doc.name}</div>
                      <div style={{ fontSize: 11, color: '#8FA3AD' }}>{doc.category} · {doc.size}</div>
                    </div>
                    <button className="btn btn-ghost btn-sm" onClick={() => setShowDocViewer(true)}>Preview</button>
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT COLUMN: Doctor Actions ── */}
            <div className="workspace-col workspace-col-scroll">
              {/* Clinical Notes */}
              <div className="card" style={{ padding: 20 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Clinical notes</h3>
                <textarea
                  className="form-textarea"
                  placeholder="Add clinical observations and notes…"
                  value={clinicalNotes}
                  onChange={e => setClinicalNotes(e.target.value)}
                  style={{ minHeight: 120 }}
                />
                <button className="btn btn-secondary btn-sm" style={{ marginTop: 8 }}>Save draft</button>
              </div>

              {/* Request More Info */}
              <button className="btn btn-outline" style={{ width: '100%' }}>
                <DuoIcon name="message" size={16} /> Request more information
              </button>

              {/* Prescription Builder */}
              <div className="card" style={{ padding: 20 }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Prescription</h3>
                <div className="disclaimer-banner" style={{ marginBottom: 16, fontSize: 11 }}>
                  <span className="disclaimer-banner-icon">
                    <SecurityIcon size={14} primaryColor="#E8A48F" secondaryColor="rgba(232,164,143,0.2)" />
                  </span>
                  Demonstration entries only. Not valid for medical use.
                </div>

                {medicines.map((med, i) => (
                  <div key={med.id} style={{
                    padding: 14, border: '1px solid #EDF2F4', borderRadius: 12, marginBottom: 10,
                    position: 'relative'
                  }}>
                    <button
                      style={{
                        position: 'absolute', top: 8, right: 8, width: 24, height: 24,
                        borderRadius: '50%', border: 'none', background: '#F6F8F9',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}
                      onClick={() => removeMedicine(med.id)}
                    >
                      <CloseIcon size={12} />
                    </button>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 13 }}>
                      <div className="form-group" style={{ gap: 4 }}>
                        <label className="form-label" style={{ fontSize: 11 }}>Medicine</label>
                        <input className="form-input" value={med.name} onChange={e => updateMedicine(med.id, 'name', e.target.value)}
                          style={{ padding: '6px 10px', fontSize: 13 }} list="med-catalogue" />
                      </div>
                      <div className="form-group" style={{ gap: 4 }}>
                        <label className="form-label" style={{ fontSize: 11 }}>Strength</label>
                        <input className="form-input" value={med.strength} onChange={e => updateMedicine(med.id, 'strength', e.target.value)}
                          style={{ padding: '6px 10px', fontSize: 13 }} />
                      </div>
                      <div className="form-group" style={{ gap: 4 }}>
                        <label className="form-label" style={{ fontSize: 11 }}>Dose</label>
                        <input className="form-input" value={med.dose} onChange={e => updateMedicine(med.id, 'dose', e.target.value)}
                          style={{ padding: '6px 10px', fontSize: 13 }} />
                      </div>
                      <div className="form-group" style={{ gap: 4 }}>
                        <label className="form-label" style={{ fontSize: 11 }}>Frequency</label>
                        <input className="form-input" value={med.frequency} onChange={e => updateMedicine(med.id, 'frequency', e.target.value)}
                          style={{ padding: '6px 10px', fontSize: 13 }} />
                      </div>
                      <div className="form-group" style={{ gap: 4 }}>
                        <label className="form-label" style={{ fontSize: 11 }}>Duration</label>
                        <input className="form-input" value={med.duration} onChange={e => updateMedicine(med.id, 'duration', e.target.value)}
                          style={{ padding: '6px 10px', fontSize: 13 }} />
                      </div>
                      <div className="form-group" style={{ gap: 4 }}>
                        <label className="form-label" style={{ fontSize: 11 }}>Meal instruction</label>
                        <input className="form-input" value={med.mealInstruction} onChange={e => updateMedicine(med.id, 'mealInstruction', e.target.value)}
                          style={{ padding: '6px 10px', fontSize: 13 }} />
                      </div>
                    </div>
                  </div>
                ))}

                <datalist id="med-catalogue">
                  {MEDICINE_CATALOGUE.map(m => <option key={m} value={m} />)}
                </datalist>

                <button className="btn btn-ghost btn-sm" onClick={addMedicine} style={{ width: '100%' }}>
                  + Add medicine
                </button>
              </div>

              {/* AI Draft Button */}
              <button className="btn btn-outline" style={{ width: '100%', borderColor: '#7C6DAF', color: '#7C6DAF', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
                onClick={() => { setShowAIDrawer(true); setAIStage(-1); setAIComplete(false); }}>
                <AIIcon size={18} /> AI-assisted clinical draft
              </button>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button className="btn btn-secondary" style={{ width: '100%' }}>Save as draft</button>
                <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => setShowApprovalModal(true)}>
                  Approve and send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══════ DOCUMENT VIEWER MODAL ══════ */}
      {showDocViewer && (
        <div className="modal-overlay" onClick={() => setShowDocViewer(false)}>
          <div className="modal" style={{ maxWidth: 700, maxHeight: '85vh', overflow: 'hidden' }} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowDocViewer(false)}>
              <CloseIcon size={16} />
            </button>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Document preview</h3>
            <div style={{
              background: '#F6F8F9', borderRadius: 12, height: 400, display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12
            }}>
              <DocumentIcon size={48} primaryColor="#B4C5CC" secondaryColor="rgba(180,197,204,0.2)" />
              <p style={{ color: '#8FA3AD', fontSize: 14 }}>Blood-Panel-April.pdf</p>
              <p style={{ color: '#B4C5CC', fontSize: 12 }}>Simulated document preview</p>
              {/* Simulated document content */}
              <div style={{
                width: '80%', padding: 24, background: 'white', borderRadius: 8,
                border: '1px solid #E2E8EB', textAlign: 'left'
              }}>
                <div style={{ height: 8, background: '#D6E1E5', borderRadius: 4, width: '60%', marginBottom: 12 }} />
                <div style={{ height: 6, background: '#EDF2F4', borderRadius: 3, width: '90%', marginBottom: 8 }} />
                <div style={{ height: 6, background: '#EDF2F4', borderRadius: 3, width: '75%', marginBottom: 8 }} />
                <div style={{ height: 6, background: '#EDF2F4', borderRadius: 3, width: '85%', marginBottom: 16 }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                  {['WBC', 'RBC', 'HGB', 'PLT', 'MCV', 'MCH'].map(l => (
                    <div key={l} style={{ padding: 8, background: '#F6F8F9', borderRadius: 6, textAlign: 'center' }}>
                      <div style={{ fontSize: 10, color: '#8FA3AD' }}>{l}</div>
                      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#011A24', marginTop: 2 }}>
                        {(Math.random() * 10 + 3).toFixed(1)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary btn-sm">← Previous</button>
                <button className="btn btn-secondary btn-sm">Next →</button>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary btn-sm">Zoom</button>
                <button className="btn btn-secondary btn-sm">Full screen</button>
                <button className="btn btn-ghost btn-sm">Download</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══════ AI DRAWER ══════ */}
      {showAIDrawer && (
        <>
          <div className="drawer-overlay" onClick={() => setShowAIDrawer(false)} />
          <div className="drawer">
            <div className="drawer-header">
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <AIIcon size={22} /> Clinical Draft Assistant
                </h3>
                <p style={{ fontSize: 13, color: '#8FA3AD', marginTop: 4 }}>
                  Generate a structured draft from the submitted information. Doctor review is required.
                </p>
              </div>
              <button className="modal-close" style={{ position: 'static' }} onClick={() => setShowAIDrawer(false)}>
                <CloseIcon size={16} />
              </button>
            </div>

            <div className="drawer-body">
              {aiStage === -1 && (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <AIIcon size={48} primaryColor="#7C6DAF" secondaryColor="rgba(124,109,175,0.15)" />
                  <p style={{ marginTop: 16, fontSize: 14, color: '#6B818C' }}>
                    Ready to generate a clinical draft based on available prototype data.
                  </p>
                  <button className="btn btn-primary btn-lg" style={{ marginTop: 20, background: '#7C6DAF' }} onClick={generateAIDraft}>
                    Generate draft
                  </button>
                </div>
              )}

              {aiStage >= 0 && !aiComplete && (
                <div style={{ padding: '20px 0' }}>
                  {AI_STAGES.map((s, i) => (
                    <div key={i} style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                      opacity: i <= aiStage ? 1 : 0.3,
                      animation: i <= aiStage ? 'fadeInUp 250ms both' : 'none'
                    }}>
                      <div style={{
                        width: 24, height: 24, borderRadius: '50%',
                        background: i < aiStage ? '#7C6DAF' : i === aiStage ? 'rgba(124,109,175,0.2)' : '#F6F8F9',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        {i < aiStage ? <CheckIcon size={12} primaryColor="white" /> : i === aiStage ? (
                          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#7C6DAF', animation: 'pulse 1s infinite' }} />
                        ) : null}
                      </div>
                      <span style={{ fontSize: 13, color: '#3E4F5A', fontFamily: "'JetBrains Mono', monospace" }}>{s}</span>
                    </div>
                  ))}
                </div>
              )}

              {aiComplete && (
                <div style={{ animation: 'fadeInUp 350ms both' }}>
                  {/* AI Draft Header */}
                  <div style={{
                    background: 'rgba(124,109,175,0.08)', border: '1px solid rgba(124,109,175,0.15)',
                    borderRadius: 12, padding: 14, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10
                  }}>
                    <AIIcon size={18} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#7C6DAF' }}>AI-GENERATED DRAFT</span>
                  </div>

                  {/* Disclaimer */}
                  <div className="disclaimer-banner" style={{ marginBottom: 20, fontSize: 11, background: '#FDF6F3' }}>
                    <span className="disclaimer-banner-icon">
                      <SecurityIcon size={14} primaryColor="#E8A48F" secondaryColor="rgba(232,164,143,0.2)" />
                    </span>
                    This draft is based only on the available prototype data. It must be reviewed, edited and approved by a licensed clinician before it is shared.
                  </div>

                  {/* Draft Sections */}
                  <AIDraftSection title="Patient summary" content="Male patient, age 42. Reports occasional dizziness, fatigue and elevated evening blood-pressure readings over the past two weeks. Known allergy to Penicillin. No current medication." />
                  <AIDraftSection title="Relevant readings" content="Heart rate: 74 BPM (stable). Blood pressure: 118/78 mmHg (within range, evening trend slightly elevated). Blood oxygen: 98% (normal). Temperature: 36.7°C (stable). Sleep: 7h 18m (adequate). Stress: Moderate (review recommended)." />
                  <AIDraftSection title="Items requiring review" content="Evening blood-pressure readings show mild upward pattern. Stress reading flagged as 'moderate' — may warrant further investigation if persistent." />
                  <AIDraftSection title="Suggested follow-up questions" content="Duration of dizziness episodes? Time of day symptoms are most noticeable? Any recent changes in diet, stress, or medication?" />
                  <AIDraftSection title="Possible tests to consider" content="24-hour ambulatory blood-pressure monitoring. Routine blood panel follow-up. ECG if heart-rate irregularity is observed." />
                  <AIDraftSection title="Example medication considerations" content="Amlodipine 5 mg — once daily. Vitamin D3 — once weekly. (Demonstration entries only. Not clinical recommendations.)" />
                  <AIDraftSection title="Lifestyle guidance" content="Maintain adequate hydration. Reduce sodium intake. Consistent sleep schedule. Regular light exercise. Record blood pressure twice daily." />
                  <AIDraftSection title="Follow-up recommendation" content="Review in two weeks. Earlier if symptoms worsen or blood-pressure readings consistently exceed 140/90 mmHg." />
                </div>
              )}
            </div>

            {aiComplete && (
              <div className="drawer-footer">
                <button className="btn btn-secondary" onClick={() => setShowAIDrawer(false)}>Close</button>
                <button className="btn btn-primary" style={{ background: '#7C6DAF' }} onClick={() => {
                  setClinicalNotes(DEFAULT_PRESCRIPTION.doctorNotes);
                  setShowAIDrawer(false);
                }}>
                  Apply to review
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* ══════ APPROVAL MODAL ══════ */}
      {showApprovalModal && (
        <div className="modal-overlay">
          <div className="modal" style={{ maxWidth: 440 }}>
            <button className="modal-close" onClick={() => { setShowApprovalModal(false); setApprovalSent(false); }}>
              <CloseIcon size={16} />
            </button>

            {!approvalSent ? (
              <>
                <div style={{ textAlign: 'center', marginBottom: 20 }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: '50%', background: 'rgba(13,113,123,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px'
                  }}>
                    <SecurityIcon size={28} />
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Clinical approval</h3>
                  <p style={{ fontSize: 14, color: '#6B818C', lineHeight: 1.6 }}>
                    Confirm that you have reviewed the patient information, medicine instructions and follow-up guidance.
                  </p>
                </div>

                <div className="form-checkbox-row" style={{ marginBottom: 24, padding: 16, background: '#F6F8F9', borderRadius: 12 }}>
                  <input type="checkbox" className="form-checkbox" checked={approvalChecked} onChange={e => setApprovalChecked(e.target.checked)} id="approval" />
                  <label htmlFor="approval" style={{ fontSize: 14, color: '#3E4F5A', cursor: 'pointer' }}>
                    I have personally reviewed this clinical response.
                  </label>
                </div>

                <button className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={!approvalChecked} onClick={handleApprove}>
                  Approve and send to patient
                </button>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: '50%', background: 'rgba(13,113,123,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px',
                  animation: 'scaleIn 400ms both'
                }}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="14" fill="#0D717B" />
                    <path d="M10 16L14 20L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Review sent.</h3>
                <p style={{ fontSize: 14, color: '#6B818C' }}>The patient will be notified.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
}

/* ── Sub-Components ── */

function InfoRow({ label, value, mono, highlight }: { label: string; value: string; mono?: boolean; highlight?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid #F6F8F9' }}>
      <span style={{ fontSize: 12, color: '#8FA3AD' }}>{label}</span>
      <span style={{
        fontSize: 13, fontWeight: 500,
        color: highlight ? '#C4563A' : '#011A24',
        fontFamily: mono ? "'JetBrains Mono', monospace" : 'inherit'
      }}>
        {value}
      </span>
    </div>
  );
}

function TimelineItem({ time, label, active }: { time: string; label: string; active?: boolean }) {
  return (
    <div style={{ display: 'flex', gap: 12, position: 'relative', paddingBottom: 16, paddingLeft: 20 }}>
      <div style={{
        position: 'absolute', left: 0, top: 4, width: 10, height: 10, borderRadius: '50%',
        background: active ? '#0D717B' : '#D6E1E5', border: '2px solid white',
        boxShadow: active ? '0 0 0 3px rgba(13,113,123,0.15)' : 'none'
      }} />
      {/* Vertical line */}
      <div style={{
        position: 'absolute', left: 4, top: 16, width: 2, height: 'calc(100% - 12px)',
        background: '#EDF2F4'
      }} />
      <div>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#8FA3AD' }}>{time}</span>
        <div style={{ fontSize: 13, color: '#011A24', marginTop: 2 }}>{label}</div>
      </div>
    </div>
  );
}

function AIDraftSection({ title, content }: { title: string; content: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h4 style={{ fontSize: 13, fontWeight: 600, color: '#7C6DAF', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {title}
      </h4>
      <p style={{ fontSize: 13, color: '#3E4F5A', lineHeight: 1.6 }}>{content}</p>
    </div>
  );
}
