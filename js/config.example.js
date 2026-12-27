// Copy to js/config.js and configure your own project. Use only a browser publishable key.
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_KEY = 'replace-with-your-publishable-key';
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
