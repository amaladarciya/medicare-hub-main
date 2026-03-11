import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface MedicineLimit {
  id: string;
  category: string;
  max_quantity: number;
  requires_prescription: boolean;
  description: string | null;
}

export function useMedicineLimits() {
  return useQuery({
    queryKey: ['medicine-limits'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('medicine_limits')
        .select('*');
      
      if (error) throw error;
      return data as MedicineLimit[];
    },
  });
}

export function getLimitForCategory(limits: MedicineLimit[] | undefined, category: string): MedicineLimit | null {
  if (!limits) return null;
  
  // Check for exact match or partial match
  return limits.find(limit => 
    category.toLowerCase().includes(limit.category.toLowerCase()) ||
    limit.category.toLowerCase().includes(category.toLowerCase())
  ) || null;
}
