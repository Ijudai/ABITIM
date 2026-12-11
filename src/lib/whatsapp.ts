/**
 * Strips formatting from a configured number so only the country code and
 * subscriber digits remain, which is the format wa.me expects.
 */
export function normaliseWhatsAppNumber(number: string): string {
  return number.replace(/\D/g, "");
}

/**
 * Builds a wa.me enquiry link, or null when no verified number is configured.
 * Page components never hardcode the business number; they pass the value from
 * `siteConfig.whatsappNumber` through this helper.
 */
export function buildWhatsAppUrl(
  number: string | null,
  message: string,
): string | null {
  if (!number) {
    return null;
  }

  const digits = normaliseWhatsAppNumber(number);
  if (!digits) {
    return null;
  }

  const text = message.trim();
  const query = text ? `?text=${encodeURIComponent(text)}` : "";

  return `https://wa.me/${digits}${query}`;
}
