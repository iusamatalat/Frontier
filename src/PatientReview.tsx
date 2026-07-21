// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Page 3: Patient Doctor Review
// Route: /patient/review
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { AppLayout } from './Layout';
import { useAppState } from './AppContext';
import {
  DuoIcon, VerifiedIcon, CalendarIcon, DocumentIcon,
  SecurityIcon, PrescriptionIcon, DownloadIcon, MedicineIcon
} from './Icons';
import { ComparisonChart } from './Charts';
import { LIFESTYLE_GUIDANCE, HEALTH_READINGS } from './data';

export function PatientReviewPage() {
  const { doctorReviews } = useAppState();
  const review = doctorReviews[0];

  if (!review) {
    return (
      <AppLayout variant="patient" userName="Jordan Mercer" userInitials="JM" pageTitle="Consultation" breadcrumbs={['Frontier Telemed', 'Patient Portal']}>
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <DuoIcon name="document" size={48} primaryColor="rgba(255,255,255,0.7)" secondaryColor="rgba(255,255,255,0.15)" />
          <h2 style={{ fontSize: 20, fontWeight: 600, color: '#FFFFFF', marginTop: 20 }}>No review available yet.</h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 8 }}>Your clinician has not yet completed their review.</p>
        </div>
      </AppLayout>
    );
  }

  const rx = review.prescription;

  const comparisonData = [
    { label: 'Heart Rate', submitted: 74, latest: 72, rangeMin: 60, rangeMax: 100, unit: 'BPM' },
    { label: 'Blood Pressure (sys)', submitted: 118, latest: 116, rangeMin: 90, rangeMax: 140, unit: 'mmHg' },
    { label: 'Blood Oxygen', submitted: 98, latest: 98, rangeMin: 95, rangeMax: 100, unit: '%' },
    { label: 'Temperature', submitted: 36.7, latest: 36.6, rangeMin: 36, rangeMax: 37.5, unit: '°C' },
  ];

  return (
    <AppLayout variant="patient" userName="Jordan Mercer" userInitials="JM" pageTitle="Doctor review" breadcrumbs={['Frontier Telemed', 'Patient Portal', 'Consultation']}>

      {/* ── Page Header ── */}
      <div className="page-header">
        <h1 style={{
          fontFamily: "'Fraunces', Georgia, serif",
          fontSize: 32, fontWeight: 300, color: '#FFFFFF',
          marginBottom: 8, lineHeight: 1.2
        }}>
          Your clinician has reviewed your submission.
        </h1>
      </div>

      {/* ── Reassurance Strip ── */}
      <div className="reassurance-strip" style={{ marginBottom: 28, animation: 'fadeInUp 350ms both 100ms' }}>
        <VerifiedIcon size={22} primaryColor="#0D717B" secondaryColor="rgba(13,113,123,0.15)" />
        <span className="reassurance-strip-text">
          Reviewed on <strong>21 July 2026</strong> at <strong>14:30</strong>.
        </span>
      </div>

      {/* ── Disclaimer ── */}
      <div className="disclaimer-banner" style={{ marginBottom: 28 }}>
        <span className="disclaimer-banner-icon">
          <SecurityIcon size={16} primaryColor="#E8A48F" secondaryColor="rgba(232,164,143,0.2)" />
        </span>
        This is a visual prototype. All clinical content, prescriptions, and medical information shown are simulated demonstration data.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
        {/* ── Main Content ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* Doctor Card */}
          <div className="card" style={{ display: 'flex', gap: 20, padding: 24, animation: 'fadeInUp 350ms both 150ms' }}>
            <div style={{
              width: 80, height: 80, borderRadius: 20,
              background: 'linear-gradient(135deg, #0D717B, #052D3A)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: 28, fontWeight: 600, flexShrink: 0
            }}>
              MV
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: '#FFFFFF' }}>Dr. Maya Vega</h3>
                <VerifiedIcon size={18} primaryColor="#00F0FF" secondaryColor="rgba(0,240,255,0.15)" />
              </div>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 8 }}>General medicine · 12 years of clinical experience</p>
              <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Review: 21 Jul 2026</span>
                <span>·</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Ref: FTM-2048-26</span>
              </div>
            </div>
          </div>

          {/* Doctor Assessment */}
          <div className="card" style={{ padding: 24, animation: 'fadeInUp 350ms both 200ms' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF' }}>Assessment</h3>
              <span className="status-chip status-completed" style={{ fontSize: 11 }}>
                <span className="status-chip-dot" />
                Prototype clinical content
              </span>
            </div>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }}>{rx.assessment}</p>
          </div>

          {/* Doctor Notes */}
          <div className="card" style={{ padding: 24, animation: 'fadeInUp 350ms both 250ms' }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', marginBottom: 16 }}>Clinical notes</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <NoteSection title="Summary" content={rx.doctorNotes} />
              <NoteSection title="Observations" content={rx.observations} />
              <NoteSection title="Recommended monitoring" content={rx.monitoring} />
              <NoteSection title="When to seek additional care" content={rx.additionalCare} />
            </div>
          </div>

          {/* Prescription Card */}
          <div style={{ animation: 'fadeInUp 350ms both 300ms' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <PrescriptionIcon size={22} />
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF' }}>Prescription</h3>
            </div>

            {/* Prescription Disclaimer */}
            <div style={{
              background: 'rgba(196,86,58,0.1)', border: '1px solid rgba(196,86,58,0.2)', borderRadius: 12,
              padding: '12px 16px', marginBottom: 16, fontSize: 13, fontWeight: 500,
              color: '#FF8A65', display: 'flex', alignItems: 'center', gap: 8
            }}>
              <SecurityIcon size={16} primaryColor="#C4563A" secondaryColor="rgba(196,86,58,0.15)" />
              Demonstration prescription — not valid for medical use.
            </div>

            {rx.medicines.map((med, i) => (
              <div key={med.id} className="prescription-card" style={{ marginBottom: 16, animation: `fadeInUp 300ms both ${350 + i * 100}ms` }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: 'rgba(13,113,123,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <MedicineIcon size={22} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
                      <h4 style={{ fontSize: 17, fontWeight: 600, color: '#FFFFFF' }}>{med.name}</h4>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: '#00F0FF' }}>{med.strength}</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
                      <PrescriptionDetail label="Dose" value={med.dose} />
                      <PrescriptionDetail label="Frequency" value={med.frequency} />
                      <PrescriptionDetail label="Duration" value={med.duration} />
                      <PrescriptionDetail label="Meal instruction" value={med.mealInstruction} />
                    </div>
                    {med.additionalInstruction && (
                      <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(255,255,255,0.05)', borderRadius: 8, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
                        <strong style={{ color: '#FFFFFF' }}>Note:</strong> {med.additionalInstruction}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Lifestyle Guidance */}
          <div style={{ animation: 'fadeInUp 350ms both 400ms' }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF', marginBottom: 16 }}>Lifestyle guidance</h3>
            <div className="grid-3">
              {LIFESTYLE_GUIDANCE.map((item, i) => (
                <div key={item.title} className="card" style={{
                  padding: 20, animation: `fadeInUp 250ms both ${450 + i * 60}ms`,
                  display: 'flex', flexDirection: 'column', gap: 10
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 12,
                    background: 'rgba(13,113,123,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <DuoIcon name={item.icon} size={20} />
                  </div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: '#FFFFFF' }}>{item.title}</h4>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Health Comparison */}
          <div className="card" style={{ padding: 24, animation: 'fadeInUp 350ms both 500ms' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF' }}>Health comparison</h3>
              <span className="disclaimer-banner" style={{ fontSize: 10, padding: '4px 10px', marginBottom: 0, background: 'transparent', border: '1px solid rgba(255,255,255,0.2)' }}>
                Not a diagnosis
              </span>
            </div>
            <ComparisonChart data={comparisonData} />
          </div>
        </div>

        {/* ── Right Column ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'sticky', top: 88 }}>

          {/* Follow-Up Card */}
          <div className="card" style={{ padding: 24, animation: 'fadeInUp 350ms both 200ms' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <CalendarIcon size={20} />
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#FFFFFF' }}>Follow-up</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <FollowUpRow label="Date" value={rx.followUpDate} />
              <FollowUpRow label="Type" value={rx.followUpType} />
              <FollowUpRow label="Time" value={rx.followUpTime} />
              <FollowUpRow label="Preparation" value="Bring blood-pressure records from the past two weeks." />
            </div>
            <div style={{
              marginTop: 16, padding: 14, background: 'rgba(255,255,255,0.05)', borderRadius: 12,
              fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5
            }}>
              <strong style={{ color: '#FFFFFF' }}>Doctor's message:</strong> Continue recording your readings and bring a summary to the follow-up.
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 16 }}>
              Book follow-up
            </button>
          </div>

          {/* Submitted Documents */}
          <div className="card" style={{ padding: 20, animation: 'fadeInUp 350ms both 300ms' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Submitted documents</h3>
            {['Blood-Panel-April.pdf', 'Previous-Prescription.pdf', 'Cardiology-Notes.pdf'].map((doc, i) => (
              <div key={doc} style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0',
                borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.1)' : 'none'
              }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: 'rgba(13,113,123,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <DocumentIcon size={14} />
                </div>
                <span style={{ fontSize: 13, color: '#FFFFFF', flex: 1 }}>{doc}</span>
                <button className="btn btn-ghost" style={{ padding: 4 }}>
                  <DownloadIcon size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Health Summary */}
          <div className="card" style={{ padding: 20, animation: 'fadeInUp 350ms both 350ms' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Health data summary</h3>
            {HEALTH_READINGS.slice(0, 5).map(r => (
              <div key={r.label} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <DuoIcon name={r.icon} size={16} />
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{r.label}</span>
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 500, color: '#FFFFFF' }}>
                  {r.value} {r.unit}
                </span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, animation: 'fadeInUp 350ms both 400ms' }}>
            <button className="btn btn-secondary" style={{ width: '100%' }}>
              <DuoIcon name="message" size={16} /> Ask a question
            </button>
            <button className="btn btn-outline" style={{ width: '100%' }}>
              <DownloadIcon size={16} /> Download summary
            </button>
            <button className="btn btn-ghost" style={{ width: '100%' }} onClick={() => window.location.href = '/patient/connect'}>
              Return to dashboard
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

/* ── Sub-Components ── */

function NoteSection({ title, content }: { title: string; content: string }) {
  return (
    <div style={{ padding: '14px 16px', background: 'rgba(255,255,255,0.05)', borderRadius: 12 }}>
      <h4 style={{ fontSize: 13, fontWeight: 600, color: '#FFFFFF', marginBottom: 6 }}>{title}</h4>
      <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>{content}</p>
    </div>
  );
}

function PrescriptionDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 14, fontWeight: 500, color: '#FFFFFF' }}>{value}</div>
    </div>
  );
}

function FollowUpRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
      <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: '#FFFFFF' }}>{value}</span>
    </div>
  );
}
