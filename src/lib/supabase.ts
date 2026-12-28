import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl: string | undefined =
  import.meta.env.VITE_SUPABASE_URL || import.meta.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey: string | undefined =
  import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

if (!supabase) {
  console.warn('Supabase env vars are missing; the enquiry form is disabled.');
}

export const BUSINESS = {
  name: 'Daksh Enterprises',
  brand: 'Oxycool Water',
  phone: '+917208573214',
  phoneDisplay: '+91 72085 73214',
  email: 'jyotipatil4343@gmail.com',
  address: '131/ Lottery House, nearby SMG School, Diva East',
  whatsapp: '917208573214',
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
