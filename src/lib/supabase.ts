import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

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
