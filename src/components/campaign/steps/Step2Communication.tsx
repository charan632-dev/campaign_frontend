'use client';
import { Globe, Phone, MessageSquare, Check } from 'lucide-react';
import { CampaignFormData } from '@/types/campaign';

interface Props {
  data: CampaignFormData;
  onChange: (data: Partial<CampaignFormData>) => void;
}

const options = [
  {
    id: 'web_call',
    label: 'Web-based Calls',
    description: 'Real-time voice calls via the web dashboard',
    icon: Globe,
    enabled: false,
    benefits: ['Instant connection', 'No telephony costs', 'Rich visual context', 'High audio quality'],
  },
  {
    id: 'voice_call',
    label: 'Voice Calls',
    description: 'Automated voice calls with personalized messages',
    icon: Phone,
    enabled: true,
    benefits: ['Higher engagement rates', 'Personal touch', 'Can handle complex info', 'Immediate feedback possible'],
  },
  {
    id: 'sms',
    label: 'SMS Messages',
    description: 'Text messages sent directly to student phones',
    icon: MessageSquare,
    enabled: false,
    benefits: ['High open rates (98%)', 'Quick delivery', 'Easy to track', 'Character limit considerations'],
  },
];

export default function Step2Communication({ data, onChange }: Props) {
  return (
    <div style={{ padding: '0 2rem 1.5rem' }}>
      <p style={{ fontSize: 14, color: '#6b7280', marginBottom: '1.25rem' }}>
        Select how you want to reach your {data.users.length} target students
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem' }}>
        {options.map(opt => {
          const Icon = opt.icon;
          const selected = data.communication_type === opt.id;
          return (
            <div
              key={opt.id}
              onClick={() => opt.enabled && onChange({ communication_type: opt.id })}
              style={{
                border: `2px solid ${selected ? '#2563eb' : '#e5e7eb'}`,
                borderRadius: 12,
                padding: '1.25rem',
                cursor: opt.enabled ? 'pointer' : 'not-allowed',
                opacity: opt.enabled ? 1 : 0.5,
                background: selected ? '#eff6ff' : '#fff',
                transition: 'all 0.2s',
                position: 'relative',
              }}
            >
              {selected && (
                <div style={{ position: 'absolute', top: 10, right: 10, background: '#2563eb', borderRadius: '50%', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={12} color="#fff" />
                </div>
              )}
              {!opt.enabled && (
                <div style={{ position: 'absolute', top: 8, right: 8, background: '#f3f4f6', color: '#9ca3af', fontSize: 10, fontWeight: 600, padding: '2px 6px', borderRadius: 8 }}>
                  SOON
                </div>
              )}
              <Icon size={24} color={selected ? '#2563eb' : '#6b7280'} style={{ marginBottom: 8 }} />
              <div style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>{opt.label}</div>
              <div style={{ fontSize: 12, color: '#6b7280', marginBottom: '0.75rem' }}>{opt.description}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: opt.enabled ? '#2563eb' : '#9ca3af', marginBottom: 6 }}>Benefits</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 3 }}>
                {opt.benefits.map(b => (
                  <li key={b} style={{ fontSize: 12, color: '#4b5563', display: 'flex', alignItems: 'flex-start', gap: 4 }}>
                    <Check size={12} color={opt.enabled ? '#10b981' : '#d1d5db'} style={{ marginTop: 2, flexShrink: 0 }} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {data.communication_type === 'voice_call' && (
        <div style={{ marginTop: '1rem', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Phone size={16} color="#16a34a" />
          <span style={{ fontSize: 13, color: '#166534', fontWeight: 500 }}>
            Voice Calls Selected — Ready to reach {data.users.length} students
          </span>
        </div>
      )}
    </div>
  );
}
