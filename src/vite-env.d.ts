/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_DIWALI_CAMPAIGN_ENABLED?: string;
  readonly VITE_DIWALI_CAMPAIGN_START?: string;
  readonly VITE_DIWALI_CAMPAIGN_END?: string;
  readonly VITE_SUPABASE_PHONE_OTP_ENABLED?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
