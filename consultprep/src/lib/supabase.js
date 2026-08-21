import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://owmfntbooqaoworoiqse.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im93bWZudGJvb3Fhb3dvcm9pcXNlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxNDI0MzEsImV4cCI6MjA5ODcxODQzMX0.bniA1Itst1CJVW1kO0iamoW0fcbetGrGcHs3CmWKciU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
