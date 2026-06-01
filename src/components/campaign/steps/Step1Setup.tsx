'use client';
import { useState, useRef, useCallback } from 'react';
import { Search, Upload, Download, X, Check } from 'lucide-react';
import { CampaignFormData, StudentUser } from '@/types/campaign';
import { campaignApi } from '@/lib/api';

interface Props {
  data: CampaignFormData;
  onChange: (data: Partial<CampaignFormData>) => void;
}

export default function Step1Setup({ data, onChange }: Props) {
  const [searchQuery, setSearchQuery]       = useState('');
  const [searchResults, setSearchResults]   = useState<StudentUser[]>([]);
  const [searching, setSearching]           = useState(false);
  const [dragOver, setDragOver]             = useState(false);
  const [uploadError, setUploadError]       = useState('');
  const [uploading, setUploading]           = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // ── Search users ──────────────────────────────────────────────
  const handleSearch = async (q: string) => {
    setSearchQuery(q);
    if (!q.trim()) { setSearchResults([]); return; }
    setSearching(true);
    try {
      const results = await campaignApi.searchUsers(q);
      setSearchResults(results);
    } catch { setSearchResults([]); }
    finally { setSearching(false); }
  };

  const toggleCallerFilter = (user: StudentUser) => {
    const exists = data.caller_filters.find(u => u.phone === user.phone);
    if (exists) {
      onChange({ caller_filters: data.caller_filters.filter(u => u.phone !== user.phone) });
    } else {
      onChange({ caller_filters: [...data.caller_filters, user] });
    }
  };

  // ── File upload ────────────────────────────────────────────────
  const handleFile = useCallback(async (file: File) => {
    setUploadError('');
    const ext = file.name.toLowerCase();
    if (!ext.endsWith('.csv') && !ext.endsWith('.xlsx')) {
      setUploadError('Only .csv and .xlsx files are allowed');
      return;
    }
    setUploading(true);
    try {
      const users = await campaignApi.parseFile(file);
      onChange({ users });
    } catch (e: any) {
      setUploadError(e?.response?.data?.detail || 'Failed to parse file');
    } finally { setUploading(false); }
  }, [onChange]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const removeUser = (phone: string) => {
    onChange({ users: data.users.filter(u => u.phone !== phone) });
  };

  return (
    <div style={{ padding: '0 2rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Block 1 — Campaign Details */}
      <section>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: '0.75rem' }}>
          Campaign Details
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>
              Campaign Name <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Admissions Outreach 2026"
              value={data.campaign_name}
              onChange={e => onChange({ campaign_name: e.target.value })}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 500, color: '#374151', display: 'block', marginBottom: 4 }}>
              Campaign Intention <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <textarea
              rows={3}
              placeholder="Describe the goal of this campaign..."
              value={data.campaign_intention}
              onChange={e => onChange({ campaign_intention: e.target.value })}
              style={{ resize: 'vertical' }}
            />
          </div>
        </div>
      </section>

      {/* Block 2 — Caller Filters */}
      <section>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: '0.75rem' }}>
          Caller Filters <span style={{ fontSize: 12, fontWeight: 400, color: '#9ca3af' }}>(optional)</span>
        </h3>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
          <input
            type="text"
            placeholder="Search by name or phone..."
            value={searchQuery}
            onChange={e => handleSearch(e.target.value)}
            style={{ paddingLeft: 36 }}
          />
        </div>

        {searching && <p style={{ fontSize: 13, color: '#6b7280', marginTop: 8 }}>Searching...</p>}

        {searchResults.length > 0 && (
          <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, marginTop: 8, overflow: 'hidden' }}>
            {searchResults.map(u => {
              const selected = !!data.caller_filters.find(f => f.phone === u.phone);
              return (
                <div key={u.phone}
                  onClick={() => toggleCallerFilter(u)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 12px', cursor: 'pointer',
                    background: selected ? '#eff6ff' : '#fff',
                    borderBottom: '1px solid #f3f4f6',
                  }}>
                  <input type="checkbox" className="custom-checkbox" checked={selected} readOnly />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{u.name}</div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>{u.phone}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {data.caller_filters.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            {data.caller_filters.map(u => (
              <span key={u.phone} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: '#eff6ff', color: '#1d4ed8',
                borderRadius: 20, padding: '4px 10px', fontSize: 13
              }}>
                {u.name}
                <X size={12} style={{ cursor: 'pointer' }} onClick={() => toggleCallerFilter(u)} />
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Block 3 — File Upload */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>
            Upload Student List <span style={{ color: '#ef4444' }}>*</span>
          </h3>
          <a
            href={campaignApi.getSampleFileUrl()}
            download
            style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#2563eb', textDecoration: 'none', fontWeight: 500 }}
          >
            <Download size={14} /> Download Sample
          </a>
        </div>

        <div
          className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => fileRef.current?.click()}
        >
          <Upload size={28} style={{ color: '#9ca3af', margin: '0 auto 8px' }} />
          <p style={{ fontSize: 14, fontWeight: 500, color: '#374151' }}>
            {uploading ? 'Parsing file...' : 'Drop your file here or click to browse'}
          </p>
          <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>Supports .csv and .xlsx — 2 columns: Name, Phone Number</p>
          <input ref={fileRef} type="file" accept=".csv,.xlsx" style={{ display: 'none' }}
            onChange={e => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }} />
        </div>

        {uploadError && (
          <p style={{ fontSize: 13, color: '#ef4444', marginTop: 6 }}>⚠ {uploadError}</p>
        )}
      </section>

      {/* Block 4 — Uploaded Users Preview */}
      {data.users.length > 0 && (
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>
              Student Preview
              <span style={{ marginLeft: 8, background: '#d1fae5', color: '#065f46', fontSize: 12, padding: '2px 8px', borderRadius: 12, fontWeight: 500 }}>
                {data.users.length} students
              </span>
            </h3>
            <button
              onClick={() => onChange({ users: [] })}
              style={{ fontSize: 12, color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>
              Clear all
            </button>
          </div>
          <div style={{ border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden', maxHeight: 220, overflowY: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f9fafb' }}>
                  <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280' }}>#</th>
                  <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280' }}>Name</th>
                  <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280' }}>Phone</th>
                  <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#6b7280' }}></th>
                </tr>
              </thead>
              <tbody>
                {data.users.map((u, i) => (
                  <tr key={u.phone} style={{ borderTop: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#9ca3af' }}>{i + 1}</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, fontWeight: 500 }}>{u.name}</td>
                    <td style={{ padding: '8px 12px', fontSize: 13, color: '#6b7280' }}>{u.phone}</td>
                    <td style={{ padding: '8px 12px' }}>
                      <X size={14} style={{ color: '#d1d5db', cursor: 'pointer' }} onClick={() => removeUser(u.phone)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
