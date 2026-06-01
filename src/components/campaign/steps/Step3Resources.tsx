'use client';
import { useState } from 'react';
import { Plus, X, Globe } from 'lucide-react';
import { CampaignFormData, Resource } from '@/types/campaign';

interface Props {
  data: CampaignFormData;
  onChange: (data: Partial<CampaignFormData>) => void;
}

const SUGGESTED = [
  { label: 'University Admissions Portal', url: 'https://admissions.university.edu' },
  { label: 'Course Catalog 2026',          url: 'https://catalog.university.edu/2026' },
  { label: 'Scholarship Information',      url: 'https://scholarships.university.edu' },
];

export default function Step3Resources({ data, onChange }: Props) {
  const [customUrl, setCustomUrl]   = useState('');
  const [customDesc, setCustomDesc] = useState('');

  const addResource = (url: string, description?: string) => {
    if (!url.trim()) return;
    const exists = data.resources.find(r => r.value === url);
    if (exists) return;
    onChange({ resources: [...data.resources, { type: 'url', value: url, description }] });
  };

  const removeResource = (val: string) => {
    onChange({ resources: data.resources.filter(r => r.value !== val) });
  };

  const handleAddCustom = () => {
    if (!customUrl.trim()) return;
    addResource(customUrl.trim(), customDesc.trim() || undefined);
    setCustomUrl(''); setCustomDesc('');
  };

  return (
    <div style={{ padding: '0 2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>Agent Education Resources</h3>
        <p style={{ fontSize: 13, color: '#6b7280' }}>Add resources to educate the AI agent about your campaign. These help the agent provide accurate information during student interactions.</p>
      </div>

      {/* Suggested */}
      <section>
        <h4 style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: '0.5rem' }}>Recommended Resources</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {SUGGESTED.map(s => {
            const added = !!data.resources.find(r => r.value === s.url);
            return (
              <div key={s.url} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 14px', border: '1px solid #e5e7eb', borderRadius: 8,
                background: added ? '#eff6ff' : '#fff'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Globe size={16} color="#6b7280" />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{s.label}</div>
                    <div style={{ fontSize: 11, color: '#9ca3af' }}>{s.url}</div>
                  </div>
                </div>
                {added
                  ? <X size={16} style={{ cursor: 'pointer', color: '#ef4444' }} onClick={() => removeResource(s.url)} />
                  : <Plus size={16} style={{ cursor: 'pointer', color: '#2563eb' }} onClick={() => addResource(s.url, s.label)} />
                }
              </div>
            );
          })}
        </div>
      </section>

      {/* Added resources */}
      {data.resources.length > 0 && (
        <section>
          <h4 style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: '0.5rem' }}>
            Added Resources ({data.resources.length})
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {data.resources.map(r => (
              <div key={r.value} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '8px 12px', background: '#f9fafb', borderRadius: 8, border: '1px solid #e5e7eb'
              }}>
                <div style={{ fontSize: 13, color: '#374151' }}>{r.description || r.value}</div>
                <X size={14} style={{ cursor: 'pointer', color: '#9ca3af' }} onClick={() => removeResource(r.value)} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Custom URL */}
      <section>
        <h4 style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: '0.75rem' }}>Add Custom Resource</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div>
            <label style={{ fontSize: 12, color: '#6b7280', display: 'block', marginBottom: 4 }}>Resource URL *</label>
            <input type="text" placeholder="https://example.com/resource" value={customUrl} onChange={e => setCustomUrl(e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: '#6b7280', display: 'block', marginBottom: 4 }}>Description (Optional)</label>
            <input type="text" placeholder="Brief description of the resource" value={customDesc} onChange={e => setCustomDesc(e.target.value)} />
          </div>
          <button className="btn-primary" onClick={handleAddCustom} disabled={!customUrl.trim()}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Plus size={16} /> Add Resource
          </button>
        </div>
      </section>
    </div>
  );
}
