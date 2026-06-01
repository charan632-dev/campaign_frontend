'use client';
import { useState } from 'react';
import { Users, Phone, Calendar, BookOpen } from 'lucide-react';
import { CampaignFormData } from '@/types/campaign';

interface Props {
  data: CampaignFormData;
  onAccept: (accepted: boolean) => void;
}

export default function Step5Review({ data, onAccept }: Props) {
  const [accepted, setAccepted] = useState(false);

  const handleCheck = (checked: boolean) => {
    setAccepted(checked);
    onAccept(checked);
  };

  const startDate = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div style={{ padding: '0 2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>Review & Launch Campaign</h3>
        <p style={{ fontSize: 13, color: '#6b7280' }}>Review all campaign details before launching</p>
      </div>

      {/* Overview cards */}
      <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 12, padding: '1.25rem' }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginBottom: 2 }}>{data.campaign_name}</div>
        <div style={{ fontSize: 13, color: '#6b7280', marginBottom: '1rem' }}>{data.campaign_intention}</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
          <div style={{ background: '#eff6ff', borderRadius: 10, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Users size={20} color="#2563eb" />
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#1e3a8a' }}>{data.users.length}</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>Target Students</div>
            </div>
          </div>
          <div style={{ background: '#f0fdf4', borderRadius: 10, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Phone size={20} color="#16a34a" />
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#166534', textTransform: 'capitalize' }}>
                {data.communication_type.replace('_', ' ')}
              </div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>Communication</div>
            </div>
          </div>
          <div style={{ background: '#fff7ed', borderRadius: 10, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Calendar size={20} color="#ea580c" />
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#9a3412' }}>
                Ends: {data.schedule.end_date || '—'} at {data.schedule.end_time}
              </div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>Schedule</div>
            </div>
          </div>
          <div style={{ background: '#faf5ff', borderRadius: 10, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: 10 }}>
            <BookOpen size={20} color="#7c3aed" />
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#5b21b6' }}>{data.resources.length} Resources</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>Added</div>
            </div>
          </div>
        </div>
      </div>

      {/* Students summary */}
      {data.users.length > 0 && (
        <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ padding: '8px 12px', background: '#f9fafb', fontSize: 12, fontWeight: 600, color: '#6b7280', borderBottom: '1px solid #e5e7eb' }}>
            ENROLLED STUDENTS
          </div>
          <div style={{ maxHeight: 140, overflowY: 'auto' }}>
            {data.users.slice(0, 5).map((u, i) => (
              <div key={u.phone} style={{ padding: '8px 12px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f3f4f6', fontSize: 13 }}>
                <span style={{ fontWeight: 500 }}>{u.name}</span>
                <span style={{ color: '#6b7280' }}>{u.phone}</span>
              </div>
            ))}
            {data.users.length > 5 && (
              <div style={{ padding: '8px 12px', fontSize: 12, color: '#9ca3af', textAlign: 'center' }}>
                +{data.users.length - 5} more students
              </div>
            )}
          </div>
        </div>
      )}

      {/* Note about scheduling */}
      <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, padding: '0.75rem 1rem' }}>
        <p style={{ fontSize: 13, color: '#92400e' }}>
          📅 <strong>Note:</strong> Calls will be dispatched automatically based on the campaign start date, not immediately after launch.
        </p>
      </div>

      {/* Terms checkbox */}
      <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', background: accepted ? '#f0fdf4' : '#f9fafb', border: `1px solid ${accepted ? '#bbf7d0' : '#e5e7eb'}`, borderRadius: 8, padding: '0.875rem 1rem' }}>
        <input
          type="checkbox"
          className="custom-checkbox"
          checked={accepted}
          onChange={e => handleCheck(e.target.checked)}
          style={{ marginTop: 2 }}
        />
        <span style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
          I accept the campaign terms and confirm that all student contact information has been obtained with proper consent. Calls will be made during business hours only.
        </span>
      </label>
    </div>
  );
}
