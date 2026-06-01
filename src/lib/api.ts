import axios from 'axios';
import { CampaignFormData, Campaign, StudentUser } from '@/types/campaign';

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
});

export const campaignApi = {
  getAll: async (): Promise<Campaign[]> => {
    const res = await API.get('/campaigns');
    return res.data.data;
  },

  create: async (data: CampaignFormData): Promise<Campaign> => {
    const res = await API.post('/campaigns', data);
    return res.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await API.delete(`/campaigns/${id}`);
  },

  updateStatus: async (id: string, status: string): Promise<Campaign> => {
    const res = await API.patch(`/campaigns/${id}/status?status=${status}`);
    return res.data.data;
  },

  searchUsers: async (q: string): Promise<StudentUser[]> => {
    const res = await API.get(`/campaigns/users/search?q=${encodeURIComponent(q)}`);
    return res.data.data;
  },

  parseFile: async (file: File): Promise<StudentUser[]> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await API.post('/campaigns/upload/parse-users', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.data;
  },

  getSampleFileUrl: (): string => {
    return `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/campaigns/upload/sample-file`;
  },
};
