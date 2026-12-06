export function isPhoneOtpEnabled() {
  return import.meta.env.VITE_SUPABASE_PHONE_OTP_ENABLED === "true";
}
