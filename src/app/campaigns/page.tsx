'use client';
import { useState, useEffect, useCallback } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { Campaign } from '@/types/campaign';
import { campaignApi } from '@/lib/api';
import CampaignList from '@/components/campaign/CampaignList';
import CreateCampaignModal from '@/components/campaign/CreateCampaignModal';

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading]     = useState(true);
  const [showModal, setShowModal] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await campaignApi.getAll();
      setCampaigns(data);
    } catch (e) {
      console.error('Failed to load campaigns', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div>
      {/* Page header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#111827', marginBottom: 2 }}>
            Outbound Campaigns
            {!loading && (
              <span style={{ marginLeft: 10, background: '#f3f4f6', color: '#6b7280', fontSize: 14, fontWeight: 500, padding: '2px 10px', borderRadius: 20 }}>
                {campaigns.length} Total
              </span>
            )}
          </h1>
          <p style={{ fontSize: 14, color: '#9ca3af' }}>Manage and launch outbound voice campaigns for student outreach</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn-secondary" onClick={load} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
          </button>
          <button className="btn-primary" onClick={() => setShowModal(true)} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Plus size={16} /> Create Campaign
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#9ca3af' }}>
          <div style={{ fontSize: 14 }}>Loading campaigns...</div>
        </div>
      ) : (
        <CampaignList campaigns={campaigns} onRefresh={load} />
      )}

      {/* Modal */}
      {showModal && (
        <CreateCampaignModal
          onClose={() => setShowModal(false)}
          onCreated={load}
        />
      )}
    </div>
  );
}
