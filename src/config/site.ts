export type PartnerSocialPlatform =
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'x'
  | 'whatsapp';

export interface PartnerSocialLink {
  platform: PartnerSocialPlatform;
  label: string;
  href: string;
}

export interface PartnerConfig {
  name: string;
  shortName: string;
  logo: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  website: string;
  email: string;
  phone: string;
  address: string;
  socials: PartnerSocialLink[];
}

export interface SiteConfig {
  brandName: string;
  brandDisplayName: string;
  tagline: string;
  founderName: string;
  diagnosedYear: number;
  copyrightYear: number;
  contact: {
    email: string;
    whatsapp: string;
    tiktok: string;
    instagram: string;
  };
  /**
   * Official collaboration partner details rendered by PartnerSection.
   */
  partner: PartnerConfig;
  /**
   * Optional endpoint URL (e.g. Formspree, Netlify Forms, or a custom API)
   * that accepts POST FormData submissions from the "Share Your Story" form.
   * When left empty, submissions are handled gracefully client-side with a
   * confirmation card and copy/email options.
   */
  storyFormEndpoint: string;
}

export const siteConfig: SiteConfig = {
  brandName: 'THE LUPUS VOICE',
  brandDisplayName: 'The Lupus Voice',
  tagline: 'Giving Lupus a Voice. Creating Understanding.',
  founderName: 'Enekole',
  diagnosedYear: 2024,
  copyrightYear: 2026,
  contact: {
    email: 'faithanthonia89@gmail.com',
    whatsapp: '+234 708 031 6547',
    tiktok: 'https://www.tiktok.com/@enekoles',
    instagram: 'https://www.instagram.com/enekoless',
  },
  partner: {
    name: 'Mablevi Lupus Foundation',
    shortName: 'MLF',
    logo: {
      src: './images/mablevi-lupus-foundation.png',
      width: 496,
      height: 503,
      alt: 'Mablevi Lupus Foundation logo',
    },
    website: 'https://mablevilupusfoundation.com/',
    email: 'mablevilupusfoundation@yahoo.com',
    phone: '+234 818 501 8688',
    address:
      'No 42 Sherifat Adenusi Avenue, ACO Estate, Lifecamp, Abuja, Nigeria',
    socials: [
      {
        platform: 'instagram',
        label: 'Instagram',
        href: 'https://www.instagram.com/mablevilupusfoundation/',
      },
      {
        platform: 'facebook',
        label: 'Facebook',
        href: 'https://www.facebook.com/share/15rsAfek4s/?mibextid=wwXIfr',
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/mablevi-lupus-foundation-4b7408365',
      },
      {
        platform: 'x',
        label: 'X',
        href: 'https://x.com/mablevilupusng',
      },
      {
        platform: 'whatsapp',
        label: 'WhatsApp Community',
        href: 'https://chat.whatsapp.com/F5GdWRqHGeYIWocCHrvmUW?mode=ac_c',
      },
    ],
  },
  storyFormEndpoint: '',
};

/**
 * Returns true if a contact value is empty or still uses an "[INSERT ...]" placeholder.
 */
export function isPlaceholder(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length === 0 || /^\[INSERT\b.*\]$/i.test(trimmed);
}

/**
 * Builds a mailto: href when a real email address is configured, or null if still placeholder.
 */
export function getEmailHref(subject?: string, body?: string): string | null {
  const email = siteConfig.contact.email.trim();
  if (isPlaceholder(email)) return null;

  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${email}${query ? `?${query}` : ''}`;
}

/**
 * Builds a WhatsApp wa.me href when a real phone number is configured, or null if still placeholder.
 */
export function getWhatsAppHref(prefillMessage?: string): string | null {
  const raw = siteConfig.contact.whatsapp.trim();
  if (isPlaceholder(raw)) return null;

  const digits = raw.replace(/\D/g, '');
  if (!digits) return null;

  if (prefillMessage) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(prefillMessage)}`;
  }
  return `https://wa.me/${digits}`;
}

/**
 * Builds a mailto: href for any email address, or null if empty/placeholder.
 */
export function getMailtoHref(email: string): string | null {
  const trimmed = email.trim();
  if (isPlaceholder(trimmed)) return null;
  return `mailto:${trimmed}`;
}

/**
 * Builds a tel: href for a published phone number, or null if empty/placeholder.
 */
export function getTelHref(phone: string): string | null {
  const trimmed = phone.trim();
  if (isPlaceholder(trimmed)) return null;

  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return null;

  return `tel:${trimmed.startsWith('+') ? '+' : ''}${digits}`;
}

/**
 * Builds a safe external URL when a real social link is configured, or null if still placeholder.
 */
export function getSocialHref(url: string): string | null {
  const trimmed = url.trim();
  if (isPlaceholder(trimmed)) return null;

  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^www\./i.test(trimmed) || /^[a-z0-9-]+\.[a-z]{2,}/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return null;
}

/**
 * Escapes HTML special characters for safe template string interpolation.
 */
export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
