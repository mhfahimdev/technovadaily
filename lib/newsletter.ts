export function newsletterEmail(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

export function newsletterEnabled() {
  return process.env.NEWSLETTER_ENABLED === "1" &&
    Boolean(process.env.KIT_API_KEY && /^[1-9]\d*$/.test(process.env.KIT_FORM_ID ?? "") &&
      process.env.UPSTASH_REDIS_REST_URL?.startsWith("https://") && process.env.UPSTASH_REDIS_REST_TOKEN);
}
