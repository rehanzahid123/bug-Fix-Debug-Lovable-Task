import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';

type Lead = {
  name: string;
  email: string;
  industry: string;
  submitted_at: string;
};

type LeadStore = {
  leads: Lead[];
  loading: boolean;
  errorMsg: string | null;
  getLeads: () => Promise<void>;
  createLead: (leadData: Partial<Lead>) => Promise<void>;
  resetError: () => void;
};

export const useLeadStore = create<LeadStore>((set) => ({
  leads: [],
  loading: false,
  errorMsg: null,

  getLeads: async () => {
    set({ loading: true, errorMsg: null });
    try {
      const { data, error } = await supabase.from('leads').select('*');
      if (error) throw error;

      set({ leads: data || [], loading: false });
    } catch (err) {
      console.error('Failed to load leads:', err);
      set({
        errorMsg: err instanceof Error ? err.message : 'Unable to retrieve leads',
        loading: false,
      });
    }
  },

  addNewLead  : async (leadData) => {
    set({ loading: true, errorMsg: null });
    try {
      const { data, error } = await supabase.from('leads').insert([leadData]).select();
      if (error) throw error;

      set((state) => ({
        leads: [...state.leads, ...(data || [])],
        loading: false,
      }));
    } catch (err) {
      console.error('Failed to create lead:', err);
      set({
        errorMsg: err instanceof Error ? err.message : 'Unable to create lead',
        loading: false,
      });
    }
  },

  resetError: () => set({ errorMsg: null }),
}));
