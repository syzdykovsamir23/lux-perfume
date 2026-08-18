import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://fqsqbnjywmulfupusvbw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxc3Fibmp5d211bGZ1cHVzdmJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcwNTMxNzcsImV4cCI6MjEwMjYyOTE3N30.yBzFdoYZ3xTtAnm59yJJYJD85jl1USDxR33HR8RIyQ0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
