'use client';
import { useState } from 'react';
import { Trash2, PauseCircle, PlayCircle, BarChart2, Users, Calendar } from 'lucide-react';
import { Campaign } from '@/types/campaign';
import { campaignApi } from '@/lib/api';

interface Props {
  campaigns: Campaign[];
  onRefresh: () => void;
}

export default function CampaignList({ campaigns, onRefresh }: Props) {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this campaign? This cannot be undone.')) return;
    setLoadingId(id);
    try { await campaignApi.delete(id); onRefresh(); }
    finally { setLoadingId(null); }
  };

  const handleToggleStatus = async (c: Campaign) => {
    const next = c.status === 'active' ? 'paused' : 'active';
    setLoadingId(c.id);
    try { await campaignApi.updateStatus(c.id, next); onRefresh(); }
    finally { setLoadingId(null); }
  };

  const statusStyle = (status: string) => {
    if (status === 'active')    return { background: '#d1fae5', color: '#065f46' };
    if (status === 'paused')    return { background: '#fef3c7', color: '#92400e' };
    if (status === 'completed') return { background: '#e0e7ff', color: '#3730a3' };
    return {};
  };

  const formatDate = (d: string) => {
    try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch { return d; }
  };

  if (campaigns.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#9ca3af' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>📢</div>
        <div style={{ fontSize: 16, fontWeight: 600, color: '#374151', marginBottom: 4 }}>No campaigns yet</div>
        <div style={{ fontSize: 14 }}>Create your first campaign to get started</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '1.25rem' }}>
      {campaigns.map(c => (
        <div key={c.id} className="campaign-card">
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.875rem' }}>
            <div style={{ flex: 1, paddingRight: 8 }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#111827', marginBottom: 2 }}>{c.campaign_name}</div>
              <div style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.4 }}>{c.campaign_intention}</div>
            </div>
            <span style={{
              ...statusStyle(c.status),
              padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', textTransform: 'capitalize'
            }}>
              {c.status}
            </span>
          </div>

          {/* Meta */}
          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6b7280' }}>
              <Users size={13} />
              {c.users.length} students
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6b7280' }}>
              <span style={{ background: '#dbeafe', color: '#1d4ed8', padding: '1px 7px', borderRadius: 10, fontSize: 11, fontWeight: 500 }}>
                {c.communication_type.replace('_', ' ')}
              </span>
            </div>
          </div>

          {/* Dates */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ fontSize: 12, color: '#9ca3af' }}>
              <span style={{ fontWeight: 500, color: '#6b7280' }}>Start: </span>
              {formatDate(c.created_at)}
            </div>
            <div style={{ fontSize: 12, color: '#9ca3af' }}>
              <span style={{ fontWeight: 500, color: '#6b7280' }}>End: </span>
              {c.schedule.end_date || '—'}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              className="btn-secondary"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 13 }}
              disabled={!!loadingId}
            >
              <BarChart2 size={14} /> Analytics
            </button>

            <button
              className="btn-secondary"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 13 }}
              onClick={() => handleToggleStatus(c)}
              disabled={loadingId === c.id}
            >
              {c.status === 'active'
                ? <><PauseCircle size={14} /> Pause</>
                : <><PlayCircle size={14} /> Resume</>
              }
            </button>

            <button
              className="btn-secondary"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 13, gridColumn: '1 / -1', color: '#ef4444', borderColor: '#fecaca' }}
              onClick={() => handleDelete(c.id)}
              disabled={loadingId === c.id}
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
