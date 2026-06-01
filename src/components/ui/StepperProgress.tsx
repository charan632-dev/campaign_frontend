'use client';
import { Check } from 'lucide-react';

const STEPS = [
  { label: 'Campaign Setup',    sub: 'Details & users' },
  { label: 'Communication',     sub: 'Choose channel' },
  { label: 'Resources',         sub: 'Add materials' },
  { label: 'Schedule',          sub: 'Set timing' },
  { label: 'Review',            sub: 'Confirm & launch' },
];

export default function StepperProgress({ current }: { current: number }) {
  const pct = Math.round(((current - 1) / (STEPS.length - 1)) * 100);

  return (
    <div style={{ padding: '1.5rem 2rem 1rem' }}>
      {/* Progress bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: '#6b7280' }}>Step {current} of {STEPS.length}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#2563eb' }}>{pct}% Complete</span>
      </div>
      <div style={{ height: 4, background: '#e5e7eb', borderRadius: 9999, marginBottom: '1.25rem', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: '#2563eb', borderRadius: 9999, transition: 'width 0.4s ease' }} />
      </div>

      {/* Step dots */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {STEPS.map((step, i) => {
          const n = i + 1;
          const done   = n < current;
          const active = n === current;
          return (
            <div key={n} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 0 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div className={`step-dot ${done ? 'done' : active ? 'active' : 'todo'}`}>
                  {done ? <Check size={16} /> : n}
                </div>
                <div style={{ fontSize: 11, fontWeight: active ? 600 : 400, color: active ? '#2563eb' : '#9ca3af', textAlign: 'center', whiteSpace: 'nowrap' }}>
                  {step.label}
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`step-line ${done ? 'done' : ''}`} style={{ margin: '0 4px', marginBottom: 20 }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
