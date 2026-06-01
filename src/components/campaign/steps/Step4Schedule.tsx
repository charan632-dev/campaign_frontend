'use client';
import { CampaignFormData } from '@/types/campaign';

interface Props {
  data: CampaignFormData;
  onChange: (data: Partial<CampaignFormData>) => void;
}

const LANGUAGES = ['English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam'];

export default function Step4Schedule({ data, onChange }: Props) {
  const updateSchedule = (patch: Partial<typeof data.schedule>) => {
    onChange({ schedule: { ...data.schedule, ...patch } });
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div style={{ padding: '0 2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>Schedule Configuration</h3>
        <p style={{ fontSize: 13, color: '#6b7280' }}>Set when and how the campaign should run.</p>
      </div>

      {/* Language + End Date */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 6 }}>Language</label>
          <select value={data.schedule.language} onChange={e => updateSchedule({ language: e.target.value })}>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 6 }}>
            Campaign End Date <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="date"
            min={today}
            value={data.schedule.end_date}
            onChange={e => updateSchedule({ end_date: e.target.value })}
          />
        </div>
      </div>

      {/* End Time */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div>
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 6 }}>
            End Time <span style={{ color: '#ef4444' }}>*</span>
          </label>
          <input
            type="time"
            value={data.schedule.end_time}
            onChange={e => updateSchedule({ end_time: e.target.value })}
          />
        </div>
      </div>

      {/* Rescheduling Window */}
      <section>
        <div style={{ marginBottom: '0.75rem' }}>
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>
            Rescheduling Window (Business Hours)
          </label>
          <p style={{ fontSize: 12, color: '#9ca3af' }}>Set the hours during which students can reschedule (24-hour format)</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ fontSize: 12, color: '#6b7280', display: 'block', marginBottom: 4 }}>Business Start Hour</label>
            <select
              value={data.schedule.business_start_hour}
              onChange={e => updateSchedule({ business_start_hour: Number(e.target.value) })}
            >
              {Array.from({ length: 24 }, (_, i) => (
                <option key={i} value={i}>{String(i).padStart(2, '0')}:00</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 12, color: '#6b7280', display: 'block', marginBottom: 4 }}>Business End Hour</label>
            <select
              value={data.schedule.business_end_hour}
              onChange={e => updateSchedule({ business_end_hour: Number(e.target.value) })}
            >
              {Array.from({ length: 24 }, (_, i) => (
                <option key={i} value={i}>{String(i).padStart(2, '0')}:00</option>
              ))}
            </select>
          </div>
        </div>
        <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 6 }}>
          Recommended: 9 AM - 6 PM for better response rates
        </p>
      </section>
    </div>
  );
}
