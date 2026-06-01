export interface StudentUser {
  name: string;
  phone: string;
}

export interface Resource {
  type: 'url' | 'file';
  value: string;
  description?: string;
}

export interface Schedule {
  language: string;
  end_date: string;
  end_time: string;
  reschedule_window: string;
  business_start_hour: number;
  business_end_hour: number;
}

export interface Campaign {
  id: string;
  campaign_name: string;
  campaign_intention: string;
  communication_type: string;
  users: StudentUser[];
  caller_filters: StudentUser[];
  resources: Resource[];
  schedule: Schedule;
  status: 'active' | 'paused' | 'completed';
  dispatched: boolean;
  created_at: string;
  updated_at: string;
}

export interface CampaignFormData {
  campaign_name: string;
  campaign_intention: string;
  communication_type: string;
  users: StudentUser[];
  caller_filters: StudentUser[];
  resources: Resource[];
  schedule: Schedule;
}

export const defaultFormData: CampaignFormData = {
  campaign_name: '',
  campaign_intention: '',
  communication_type: 'voice_call',
  users: [],
  caller_filters: [],
  resources: [],
  schedule: {
    language: 'English',
    end_date: '',
    end_time: '17:00',
    reschedule_window: '9AM-6PM',
    business_start_hour: 9,
    business_end_hour: 18,
  },
};
