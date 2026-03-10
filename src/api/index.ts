import apiClient from './apiClient';

export const analyticsApi = {
    getDashboardData: async () => {
        const response = await apiClient.get('/analytics/dashboard');
        return response.data;
    },
};

export const authApi = {
    login: async (formData: FormData) => {
        const response = await apiClient.post('/auth/login', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });
        return response.data;
    },
    register: async (userData: any) => {
        const response = await apiClient.post('/auth/register', userData);
        return response.data;
    },
};

export const leadsApi = {
    searchLeads: async (params: any) => {
        const response = await apiClient.get('/leads/search', { params });
        return response.data;
    },
    triggerDiscovery: async () => {
        const response = await apiClient.post('/admin/run-discovery');
        return response.data;
    },
    triggerQualification: async () => {
        const response = await apiClient.post('/admin/run-qualification');
        return response.data;
    },
    saveLead: async (id: number) => {
        const response = await apiClient.post(`/leads/save/${id}`);
        return response.data;
    },
    getSavedLeads: async () => {
        const response = await apiClient.get('/leads/saved');
        return response.data;
    },
    getHighOpportunityLeads: async () => {
        const response = await apiClient.get('/leads/high-opportunity');
        return response.data;
    },
    getTopProbabilityLeads: async () => {
        const response = await apiClient.get('/leads/top-probability');
        return response.data;
    },
};

export const messagesApi = {
    generateMessages: async (leadId: number) => {
        const response = await apiClient.post(`/messages/generate/${leadId}`);
        return response.data;
    },
    generatePersonalizedMessages: async (leadId: number) => {
        const response = await apiClient.post(`/messages/personalized/${leadId}`);
        return response.data;
    },
};

export const campaignsApi = {
    createCampaign: async (campaignData: any) => {
        const response = await apiClient.post('/campaigns/create', campaignData);
        return response.data;
    },
    getCampaigns: async () => {
        const response = await apiClient.get('/campaigns');
        return response.data;
    },
    addLeadToCampaign: async (campaignId: number, leadId: number) => {
        const response = await apiClient.post(`/campaigns/${campaignId}/add-lead`, { lead_id: leadId });
        return response.data;
    },
    getCampaignLeads: async (campaignId: number) => {
        const response = await apiClient.get(`/campaigns/${campaignId}/leads`);
        return response.data;
    },
    updateLeadStatus: async (campaignId: number, leadId: number, status: string) => {
        const response = await apiClient.patch(`/campaigns/${campaignId}/lead-status`, { lead_id: leadId, status });
        return response.data;
    },
};

export const billingApi = {
    getSubscription: async () => {
        const response = await apiClient.get('/billing/subscription');
        return response.data;
    },
};

export const usersApi = {
    getMe: async () => {
        const response = await apiClient.get('/users/me');
        return response.data;
    },
    updateProfile: async (data: any) => {
        const response = await apiClient.patch('/users/me', data);
        return response.data;
    },
};
export const adminApi = {
    getSystemStats: async () => {
        const response = await apiClient.get('/admin/system-stats');
        return response.data;
    },
};
