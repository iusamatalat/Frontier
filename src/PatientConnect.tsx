// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Page 1: Patient Connection & Submission
// Route: /patient/connect
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useState, useEffect, useCallback } from 'react';
import { AppLayout } from './Layout';
import bandImg from './assets/band.png';
import { DuoIcon, HealthBandIcon, CheckIcon, CloseIcon, SecurityIcon, UploadIcon } from './Icons';
import { Sparkline, TrendChart } from './Charts';
import { HEALTH_READINGS, DUMMY_DOCUMENTS, DEFAULT_PATIENT, TREND_DATA } from './data';
import type { ConnectionStatus, SubmissionStep, MedicalDocument, PatientInfo } from './types';

const STEPS: { key: SubmissionStep; label: string }[] = [
  { key: 'connect', label: 'Connect' },
  { key: 'review', label: 'Review data' },
  { key: 'documents', label: 'Add documents' },
  { key: 'submit', label: 'Submit' },
];

const CONNECTION_STAGES = [
  'Searching for device…',
  'Secure connection established.',
  'Reading encrypted health data…',
  'Synchronisation completed.'
];

export function PatientConnectPage() {
  const [currentStep, setCurrentStep] = useState<SubmissionStep>('connect');
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('idle');
  const [connectionStage, setConnectionStage] = useState(0);
  const [documents, setDocuments] = useState<MedicalDocument[]>(DUMMY_DOCUMENTS);
  const [patientInfo, setPatientInfo] = useState<PatientInfo>(DEFAULT_PATIENT);
  const [privacyAck, setPrivacyAck] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [trendTab, setTrendTab] = useState('heartRate');
  const [trendPeriod, setTrendPeriod] = useState('7 days');
  const [dragging, setDragging] = useState(false);
  const [liveReadings, setLiveReadings] = useState(HEALTH_READINGS);

  useEffect(() => {
    if (currentStep !== 'review') return;
    
    const interval = setInterval(() => {
      setLiveReadings(prev => prev.map(reading => {
        let newValue = String(reading.value);
        let newSparkline = [...reading.sparkline];
        
        const rLabel = reading.label;
        if (rLabel === 'Heart Rate' || rLabel === 'Blood Oxygen' || rLabel === 'Daily Steps' || rLabel === 'Respiratory Rate') {
          let val = parseInt(newValue.replace(/,/g, ''));
          if (!isNaN(val)) {
            const change = Math.floor(Math.random() * 3) - 1; 
            val += change;
            const newSparkVal = newSparkline[newSparkline.length - 1] + change;
            newSparkline.shift();
            newSparkline.push(newSparkVal);
            newValue = rLabel === 'Daily Steps' ? val.toLocaleString() : String(val);
          }
        } else if (rLabel === 'Blood Pressure') {
          const parts = newValue.split('/');
          if (parts.length === 2) {
            let sys = parseInt(parts[0]) + Math.floor(Math.random() * 3) - 1;
            let dia = parseInt(parts[1]) + Math.floor(Math.random() * 3) - 1;
            newValue = `${sys}/${dia}`;
            const newSparkVal = newSparkline[newSparkline.length - 1] + Math.floor(Math.random() * 3) - 1;
            newSparkline.shift();
            newSparkline.push(newSparkVal);
          }
        } else if (rLabel === 'Temperature') {
          let val = parseFloat(newValue);
          if (!isNaN(val)) {
            const change = (Math.random() * 0.2 - 0.1); 
            val += change;
            const newSparkVal = newSparkline[newSparkline.length - 1] + change;
            newSparkline.shift();
            newSparkline.push(newSparkVal);
            newValue = val.toFixed(1);
          }
        }
        return { ...reading, value: newValue, sparkline: newSparkline };
      }));
    }, 1500);

    return () => clearInterval(interval);
  }, [currentStep]);

  const stepIndex = STEPS.findIndex(s => s.key === currentStep);

  const connectBand = useCallback(() => {
    setConnectionStatus('searching');
    setConnectionStage(0);
    const timers = [
      setTimeout(() => { setConnectionStatus('connecting'); setConnectionStage(1); }, 600),
      setTimeout(() => { setConnectionStatus('reading'); setConnectionStage(2); }, 1200),
      setTimeout(() => { setConnectionStatus('synced'); setConnectionStage(3); }, 2000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const useSampleData = useCallback(() => {
    setConnectionStatus('synced');
    setConnectionStage(3);
  }, []);

  const removeDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const updatePatient = (field: keyof PatientInfo, value: string) => {
    setPatientInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    setShowSuccess(true);
  };

  const canProceed = () => {
    if (currentStep === 'connect') return connectionStatus === 'synced';
    if (currentStep === 'review') return true;
    if (currentStep === 'documents') return true;
    if (currentStep === 'submit') return privacyAck;
    return false;
  };

  const nextStep = () => {
    const idx = stepIndex;
    if (idx < STEPS.length - 1) {
      setCurrentStep(STEPS[idx + 1].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    const idx = stepIndex;
    if (idx > 0) {
      setCurrentStep(STEPS[idx - 1].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <AppLayout variant="patient" userName="Jordan Mercer" userInitials="JM" pageTitle="Connect and submit" breadcrumbs={['Frontier Telemed', 'Patient Portal']}>
      {/* Premium Dashboard Header */}
      <div className="card" style={{ marginBottom: 32, display: 'flex', flexDirection: 'column', gap: 24, padding: '32px 40px', position: 'relative', overflow: 'hidden', animation: 'fadeInUp 400ms both' }}>
        {/* Subtle background glow effect */}
        <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(13,113,123,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
        
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1 className="page-header-title" style={{ fontSize: 28, letterSpacing: '0.5px', color: '#FFFFFF' }}>CONNECT AND SUBMIT</h1>
          <p className="page-header-subtitle" style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', maxWidth: 600 }}>Connect your health band, review your readings and send your information to a clinician.</p>
        </div>

        {/* Progress Steps */}
        <div className="progress-steps" style={{ animation: 'fadeInUp 350ms both 100ms', marginBottom: 0, marginTop: 12 }}>
          {STEPS.map((step, i) => (
            <div key={step.key} className={`progress-step ${i < stepIndex ? 'completed' : i === stepIndex ? 'active' : 'pending'}`}>
              <div className="progress-step-number" style={{ 
                width: 36, height: 36, 
                boxShadow: i === stepIndex ? '0 0 0 6px rgba(13,113,123,0.15)' : 'none',
                transition: 'all 300ms ease'
              }}>
                {i < stepIndex ? <CheckIcon size={18} primaryColor="white" /> : i + 1}
              </div>
              <span className="progress-step-label" style={{ 
                fontWeight: i === stepIndex ? 600 : 500,
                color: i === stepIndex ? '#FFFFFF' : 'rgba(255,255,255,0.5)',
                fontSize: 14,
                letterSpacing: '0.2px'
              }}>{step.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="disclaimer-banner" style={{ marginBottom: 24, animation: 'fadeIn 300ms both 200ms' }}>
        <span className="disclaimer-banner-icon">
          <SecurityIcon size={16} primaryColor="#E8A48F" secondaryColor="rgba(232,164,143,0.2)" />
        </span>
        This is a visual prototype. All health data, medical documents, and clinical information shown are simulated demonstration content.
      </div>

      {/* ══════ STEP: CONNECT ══════ */}
      {currentStep === 'connect' && (
        <div style={{ animation: 'fadeInUp 350ms both' }}>
          <DeviceConnectionPanel
            status={connectionStatus}
            stage={connectionStage}
            onConnect={connectBand}
            onSample={useSampleData}
            onNext={nextStep}
          />
        </div>
      )}

      {/* ══════ STEP: REVIEW DATA ══════ */}
      {currentStep === 'review' && (
        <div style={{ animation: 'fadeInUp 350ms both' }}>
          {/* Health Summary Grid */}
          <div className="section">
            <div className="section-header">
              <div>
                <h2 className="section-title">Health summary</h2>
                <p className="section-subtitle">Eight categories synchronised from your health band.</p>
              </div>
            </div>
            <div className="grid-4">
              {liveReadings.map((reading, i) => (
                <MetricCard key={reading.label} reading={reading} delay={i} />
              ))}
            </div>
          </div>

          {/* Health Trends */}
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">Health trends</h2>
            </div>
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div className="tabs" style={{ display: 'inline-flex' }}>
                  {[
                    { key: 'heartRate', label: 'Heart rate' },
                    { key: 'bloodPressure', label: 'Blood pressure' },
                    { key: 'oxygen', label: 'Oxygen' },
                    { key: 'sleep', label: 'Sleep' }
                  ].map(t => (
                    <button key={t.key} className={`tab ${trendTab === t.key ? 'active' : ''}`} onClick={() => setTrendTab(t.key)}>
                      {t.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  {['Today', '7 days', '30 days', 'Custom'].map(p => (
                    <button key={p} className={`tab ${trendPeriod === p ? 'active' : ''}`} onClick={() => setTrendPeriod(p)}>
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <TrendChart
                data={TREND_DATA[trendTab as keyof typeof TREND_DATA]}
                activeTab={trendTab}
              />
            </div>
          </div>

          <StepNavigation onPrev={prevStep} onNext={nextStep} nextLabel="Continue to documents" />
        </div>
      )}

      {/* ══════ STEP: DOCUMENTS ══════ */}
      {currentStep === 'documents' && (
        <div style={{ animation: 'fadeInUp 350ms both' }}>
          <div className="section">
            <div className="section-header">
              <div>
                <h2 className="section-title">Medical documents</h2>
                <p className="section-subtitle">Upload relevant medical documents for your clinician to review.</p>
              </div>
            </div>

            {/* Upload Area */}
            <div
              className={`upload-area ${dragging ? 'dragging' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); }}
            >
              <UploadIcon size={40} primaryColor="#0D717B" secondaryColor="rgba(13,113,123,0.15)" />
              <p style={{ marginTop: 12, fontSize: 15, fontWeight: 500, color: '#FFFFFF' }}>
                Drag files here or click to upload
              </p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
                Blood test · Imaging report · Previous prescription · Referral · Medical history
              </p>
            </div>

            {/* File List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
              {documents.map((doc, i) => (
                <div key={doc.id} className="file-row" style={{ animation: `fadeInUp 250ms both ${i * 80}ms` }}>
                  <div className="file-row-icon" style={{ background: 'rgba(13,113,123,0.08)' }}>
                    <DuoIcon name="document" size={20} />
                  </div>
                  <div className="file-row-info">
                    <div className="file-row-name">{doc.name}</div>
                    <div className="file-row-meta">
                      <span>{doc.category}</span>
                      <span>·</span>
                      <span>{doc.size}</span>
                      <span>·</span>
                      <span>{doc.date}</span>
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-sm">Preview</button>
                  <button className="btn btn-icon btn-ghost" onClick={() => removeDocument(doc.id)} title="Remove">
                    <CloseIcon size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <StepNavigation onPrev={prevStep} onNext={nextStep} nextLabel="Continue to submission" />
        </div>
      )}

      {/* ══════ STEP: SUBMIT ══════ */}
      {currentStep === 'submit' && (
        <div style={{ animation: 'fadeInUp 350ms both' }}>
          {/* Patient Information Form */}
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">Patient information</h2>
            </div>
            <div className="card">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 20 }}>
                <div className="form-group">
                  <label className="form-label">Full name</label>
                  <input className="form-input" value={patientInfo.fullName} onChange={e => updatePatient('fullName', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Date of birth</label>
                  <input className="form-input" value={patientInfo.dateOfBirth} onChange={e => updatePatient('dateOfBirth', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select className="form-select" value={patientInfo.gender} onChange={e => updatePatient('gender', e.target.value)}>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                    <option>Prefer not to say</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 20 }}>
                <div className="form-group">
                  <label className="form-label">Primary symptoms</label>
                  <textarea className="form-textarea" value={patientInfo.symptoms} onChange={e => updatePatient('symptoms', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Date symptoms began</label>
                  <input className="form-input" value={patientInfo.symptomDate} onChange={e => updatePatient('symptomDate', e.target.value)} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 20 }}>
                <div className="form-group">
                  <label className="form-label">Existing conditions</label>
                  <input className="form-input" value={patientInfo.conditions} onChange={e => updatePatient('conditions', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Allergies</label>
                  <input className="form-input" value={patientInfo.allergies} onChange={e => updatePatient('allergies', e.target.value)} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 20 }}>
                <div className="form-group">
                  <label className="form-label">Current medicines</label>
                  <input className="form-input" value={patientInfo.currentMedication} onChange={e => updatePatient('currentMedication', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Previous procedures</label>
                  <input className="form-input" value={patientInfo.previousProcedures} onChange={e => updatePatient('previousProcedures', e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Additional information</label>
                <textarea className="form-textarea" value={patientInfo.additionalInfo} onChange={e => updatePatient('additionalInfo', e.target.value)} />
              </div>
            </div>
          </div>

          {/* Submission Review */}
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">Review before submission</h2>
            </div>
            <div className="card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <ReviewItem icon="healthBand" label="Device connected" detail="Frontier Health Band 02" status="completed" />
                <ReviewItem icon="heart" label="Eight health categories included" detail="Previous seven days" status="completed" />
                <ReviewItem icon="document" label={`${documents.length} document${documents.length !== 1 ? 's' : ''} attached`} detail="Blood test, prescription, notes" status="completed" />
                <ReviewItem icon="profile" label="Patient information completed" detail={patientInfo.fullName} status="completed" />
                <ReviewItem icon="prescription" label="Assigned clinical department" detail="General medicine" status="info" />
              </div>
            </div>

            {/* Privacy Acknowledgement */}
            <div style={{ marginTop: 20 }}>
              <div className="form-checkbox-row">
                <input type="checkbox" className="form-checkbox" checked={privacyAck} onChange={e => setPrivacyAck(e.target.checked)} id="privacy" />
                <label htmlFor="privacy" style={{ fontSize: 14, color: '#FFFFFF', lineHeight: 1.5, cursor: 'pointer' }}>
                  I acknowledge that this is a prototype demonstration. In a real application, this would include privacy consent, data-handling terms, and clinical disclaimers.
                </label>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
              <button className="btn btn-secondary" onClick={prevStep}>Back</button>
              <button className="btn btn-primary btn-lg" disabled={!canProceed()} onClick={handleSubmit}>
                Submit for clinical review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════ SUCCESS MODAL ══════ */}
      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal" style={{ textAlign: 'center', maxWidth: 440 }}>
            {/* Success Animation */}
            <div style={{
              width: 64, height: 64, borderRadius: '50%', background: 'rgba(13,113,123,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
              animation: 'scaleIn 400ms both'
            }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" fill="#0D717B" />
                <path d="M10 16L14 20L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  strokeDasharray="24" strokeDashoffset="0"
                  style={{ animation: 'checkmark 500ms ease-out 300ms both' }}
                />
              </svg>
            </div>

            <h3 style={{ fontSize: 20, fontWeight: 600, color: '#FFFFFF', marginBottom: 8 }}>
              Submission received.
            </h3>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 24, lineHeight: 1.6 }}>
              Your information has been submitted for clinical review.
            </p>

            <div style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: 20, textAlign: 'left',
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 24px', marginBottom: 24
            }}>
              <DetailRow label="Reference" value="FTM-2048-26" mono />
              <DetailRow label="Assigned clinician" value="Dr. Maya Vega" />
              <DetailRow label="Status" value="Waiting for review" chip="info" />
              <DetailRow label="Expected review" value="Within 24 hours" />
              <DetailRow label="Submitted" value="21 Jul 2026, 09:14" mono />
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => setShowSuccess(false)}>View submission</button>
              <button className="btn btn-primary" onClick={() => window.location.href = '/patient/review'}>
                Return to dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}

/* ── Sub-Components ── */

function DeviceConnectionPanel({
  status, stage, onConnect, onSample, onNext
}: {
  status: ConnectionStatus; stage: number;
  onConnect: () => void; onSample: () => void; onNext: () => void;
}) {
  return (
    <div className="card" style={{
      padding: 40,
      display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center',
      position: 'relative', overflow: 'hidden'
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '30%', width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(13,113,123,0.15) 0%, transparent 70%)',
        transform: 'translate(-50%, -50%)', pointerEvents: 'none'
      }} />

      {/* Device Visual */}
      <div style={{ textAlign: 'center', position: 'relative' }}>
        {/* Connection pulse rings */}
        {(status === 'searching' || status === 'connecting' || status === 'reading') && (
          <>
            <div style={{
              position: 'absolute', top: '50%', left: '50%', width: 260, height: 260,
              border: '2px solid rgba(13,113,123,0.3)', borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              animation: 'connectionPulse 2s ease-out infinite'
            }} />
            <div style={{
              position: 'absolute', top: '50%', left: '50%', width: 320, height: 320,
              border: '2px solid rgba(13,113,123,0.2)', borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              animation: 'connectionPulse 2s ease-out infinite 0.5s'
            }} />
          </>
        )}

        {/* Health Band Visual */}
        <div style={{
          width: 240, height: 240, margin: '0 auto', position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 600ms ease',
          zIndex: 10
        }}>
          <img src={bandImg} alt="Health Band" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          {status === 'synced' && (
            <div style={{
              position: 'absolute', top: 12, right: 12,
              width: 24, height: 24, borderRadius: '50%',
              background: '#0D717B', display: 'flex', alignItems: 'center', justifyContent: 'center',
              animation: 'scaleIn 300ms both'
            }}>
              <CheckIcon size={14} primaryColor="white" />
            </div>
          )}
        </div>
      </div>

      {/* Device Info */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 380 }}>
        <h3 style={{ color: 'white', fontSize: 22, fontWeight: 600, marginBottom: 8 }}>
          Frontier Health Band 02
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 24 }}>
          Medical-grade wearable health monitor
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 24px', marginBottom: 24 }}>
          <DeviceDetail label="Battery" value="84%" />
          <DeviceDetail label="Last synchronised" value="Today, 08:42" />
          <DeviceDetail label="Connection" value="Bluetooth" />
          <DeviceDetail label="Device ID" value="FHB-2048-AX" />
          <DeviceDetail label="Available readings" value="12" />
          <DeviceDetail label="Data period" value="Previous 7 days" />
        </div>

        {/* Connection Status */}
        {status !== 'idle' && status !== 'synced' && (
          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CONNECTION_STAGES.slice(0, stage + 1).map((s, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                animation: 'fadeInUp 250ms both'
              }}>
                {i <= stage && (
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%',
                    background: i < stage ? '#0D717B' : 'rgba(13,113,123,0.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {i < stage ? <CheckIcon size={10} primaryColor="white" /> : (
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#0D717B', animation: 'pulse 1s infinite' }} />
                    )}
                  </div>
                )}
                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>{s}</span>
              </div>
            ))}
          </div>
        )}

        {status === 'synced' && (
          <div style={{ animation: 'fadeInUp 350ms both', marginTop: 'auto' }}>
            <div style={{
              background: 'rgba(13,113,123,0.15)', borderRadius: 12, padding: '12px 16px',
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20,
              border: '1px solid rgba(13,113,123,0.25)',
            }}>
              <CheckIcon size={18} primaryColor="#3BB0B8" />
              <span style={{ color: '#3BB0B8', fontSize: 14, fontWeight: 500 }}>
                Band connected. Twelve readings are ready.
              </span>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={onNext}>
              Continue to review
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
        )}

        {status === 'idle' && (
          <div style={{ display: 'flex', gap: 12, marginTop: 'auto' }}>
            <button className="btn btn-primary btn-lg" onClick={onConnect}>
              Connect band
            </button>
            <button className="btn btn-white" onClick={onSample}>
              Use sample data
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function DeviceDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: "'JetBrains Mono', monospace" }}>{value}</div>
    </div>
  );
}

function MetricCard({ reading, delay }: { reading: typeof HEALTH_READINGS[0]; delay: number }) {
  const [counted, setCounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setCounted(true), 300 + delay * 80); return () => clearTimeout(t); }, [delay]);

  const iconBg: Record<string, string> = {
    normal: 'rgba(42,157,143,0.08)',
    review: 'rgba(196,150,44,0.08)',
    high: 'rgba(196,86,58,0.08)',
    info: 'rgba(74,144,184,0.08)',
  };

  return (
    <div className="metric-card" style={{ animation: `fadeInUp 300ms both ${delay * 80}ms` }}>
      <div className="metric-card-header">
        <div className="metric-card-icon" style={{ background: iconBg[reading.status] || iconBg.normal }}>
          <DuoIcon name={reading.icon} size={22} />
        </div>
        <div className="tooltip-trigger">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" fill="rgba(143,163,173,0.1)" />
            <text x="8" y="11" textAnchor="middle" fill="#8FA3AD" fontSize="10" fontWeight="600">i</text>
          </svg>
          <div className="tooltip-content">{reading.statusLabel}</div>
        </div>
      </div>
      <div className="metric-card-label">{reading.label}</div>
      <div className="metric-card-value" style={{ opacity: counted ? 1 : 0, transition: 'opacity 300ms' }}>
        {reading.value}
        {reading.unit && <span className="metric-card-unit">{reading.unit}</span>}
      </div>
      <div className="metric-card-footer">
        <div className="metric-card-comparison">
          <span className={`status-chip status-${reading.status}`} style={{ padding: '2px 8px', fontSize: 11 }}>
            <span className="status-chip-dot" />
            {reading.statusLabel}
          </span>
        </div>
        <div className="metric-card-sparkline">
          <Sparkline data={reading.sparkline} />
        </div>
      </div>
      <div style={{ fontSize: 11, color: '#8FA3AD', marginTop: -4 }}>{reading.comparison}</div>
    </div>
  );
}

function ReviewItem({ icon, label, detail, status }: { icon: string; label: string; detail: string; status: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: status === 'completed' ? 'rgba(13,113,123,0.08)' : 'rgba(74,144,184,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        {status === 'completed' ? <CheckIcon size={18} primaryColor="#0D717B" /> : <DuoIcon name={icon} size={18} />}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.9)' }}>{label}</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{detail}</div>
      </div>
      <span className={`status-chip status-${status}`} style={{ fontSize: 11 }}>
        <span className="status-chip-dot" />
        {status === 'completed' ? 'Ready' : 'Pending'}
      </span>
    </div>
  );
}

function DetailRow({ label, value, chip, mono }: { label: string; value: string; chip?: string; mono?: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>{label}</span>
      {chip ? (
        <span className={`status-chip status-${chip}`} style={{ alignSelf: 'flex-start', marginTop: 2 }}>
          <span className="status-chip-dot" />
          {value}
        </span>
      ) : (
        <span style={{
          fontSize: 14, color: '#FFFFFF', fontWeight: 500,
          fontFamily: mono ? "'JetBrains Mono', monospace" : 'inherit'
        }}>{value}</span>
      )}
    </div>
  );
}

function StepNavigation({ onPrev, onNext, nextLabel }: { onPrev: () => void; onNext: () => void; nextLabel: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
      <button className="btn btn-secondary" onClick={onPrev}>Back</button>
      <button className="btn btn-primary btn-lg" onClick={onNext}>
        {nextLabel}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}
