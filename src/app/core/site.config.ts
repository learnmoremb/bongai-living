/**
 * Business details shown across the site.
 * TODO: replace the placeholder contact details with Bongai Living's real ones.
 */
export const SITE = {
  name: 'Bongai Living',
  tagline: 'Sleep, sculpted.',
  /** International format, digits only — used for wa.me links. */
  whatsapp: '263782555257',
  phoneDisplay: '+263 78 255 5257',
  email: 'hello@bongailiving.co.za',
  address: 'Showroom & workshop — by appointment',
  hours: 'Mon–Fri 08:00–17:00 · Sat 09:00–13:00',
  instagram: 'https://instagram.com/',
  tiktok: 'https://tiktok.com/',
  facebook: 'https://facebook.com/',
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
