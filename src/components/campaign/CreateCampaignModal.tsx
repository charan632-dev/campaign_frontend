'use client';
import { useState } from 'react';
import { X } from 'lucide-react';
import StepperProgress from '@/components/ui/StepperProgress';
import Step1Setup from './steps/Step1Setup';
import Step2Communication from './steps/Step2Communication';
import Step3Resources from './steps/Step3Resources';
import Step4Schedule from './steps/Step4Schedule';
import Step5Review from './steps/Step5Review';
import { CampaignFormData, defaultFormData } from '@/types/campaign';
import { campaignApi } from '@/lib/api';

interface Props {
  onClose: () => void;
  onCreated: () => void;
}

export default function CreateCampaignModal({ onClose, onCreated }: Props) {
  const [step, setStep]       = useState(1);
  const [data, setData]       = useState<CampaignFormData>(defaultFormData);
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]     = useState('');

  const update = (patch: Partial<CampaignFormData>) => {
    setData(prev => ({ ...prev, ...patch }));
  };

  // ── Validation per step ──────────────────────────────────────
  const canNext = (): boolean => {
    if (step === 1) return !!data.campaign_name.trim() && !!data.campaign_intention.trim() && data.users.length > 0;
    if (step === 2) return !!data.communication_type;
    if (step === 3) return true; // optional
    if (step === 4) return !!data.schedule.end_date && !!data.schedule.end_time;
    if (step === 5) return accepted;
    return false;
  };

  const next = () => setStep(s => Math.min(s + 1, 5));
  const back = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      await campaignApi.create(data);
      onCreated();
      onClose();
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Failed to create campaign. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const NEXT_LABELS: Record<number, string> = {
    1: 'Next: Communication',
    2: 'Next: Add Resources',
    3: 'Next: Schedule Campaign',
    4: 'Next: Review & Launch',
    5: 'Launch Campaign',
  };

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem 0' }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>Create Outbound Campaign</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        {/* Stepper */}
        <StepperProgress current={step} />

        {/* Divider */}
        <div style={{ height: 1, background: '#f3f4f6', marginBottom: '1rem' }} />

        {/* Step content */}
        {step === 1 && <Step1Setup data={data} onChange={update} />}
        {step === 2 && <Step2Communication data={data} onChange={update} />}
        {step === 3 && <Step3Resources data={data} onChange={update} />}
        {step === 4 && <Step4Schedule data={data} onChange={update} />}
        {step === 5 && <Step5Review data={data} onAccept={setAccepted} />}

        {/* Error */}
        {error && (
          <div style={{ margin: '0 2rem', padding: '0.75rem 1rem', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8 }}>
            <p style={{ fontSize: 13, color: '#dc2626' }}>{error}</p>
          </div>
        )}

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem 1.5rem', borderTop: '1px solid #f3f4f6', marginTop: '1rem' }}>
          {step > 1
            ? <button className="btn-secondary" onClick={back}>← Back</button>
            : <div />
          }
          <button
            className="btn-primary"
            disabled={!canNext() || submitting}
            onClick={step === 5 ? handleSubmit : next}
            style={{ minWidth: 180 }}
          >
            {submitting ? 'Launching...' : NEXT_LABELS[step]}
          </button>
        </div>
      </div>
    </div>
  );
}
