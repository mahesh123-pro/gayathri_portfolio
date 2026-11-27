export function hasSharedRateLimiter() {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN &&
    process.env.CONTACT_RATE_LIMIT_SECRET,
  );
}
export function isContactConfigured() {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL && process.env.CONTACT_TO_EMAIL,
  );
  return emailConfigured && (process.env.NODE_ENV !== "production" || hasSharedRateLimiter());
}
