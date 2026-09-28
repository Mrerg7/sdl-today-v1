export const SITE = {
  name: 'sdl.today',
  title: 'SDL.Today for Sale | Premium Scottsdale News, Sports & Politics Domain',
  description:
    'Buy sdl.today — a short, brandable .today domain for Scottsdale news, sports coverage, and local political commentary. Confidential acquisition inquiries welcome.',
  url: 'https://sdl.today/',
  email: 'sales@desertrich.com',
  locale: 'en_US',
  location: 'Scottsdale, Arizona',
  googleSiteVerification: 'iM8cVkCRIcUnAAYeC1r_FHLjBa2KX2vZJMzRmvNNK80',
} as const;

export const CF_IMAGES = {
  accountHash: '-sPAUAWeA405NiWJ0SNIQA',
  heroImageId: '4ad730c1-c960-4f2c-9218-6a6236c9cd00',
} as const;

export function cfImageUrl(imageId: string, variant = 'public'): string {
  return `https://imagedelivery.net/${CF_IMAGES.accountHash}/${imageId}/${variant}`;
}

export const OG_IMAGE = cfImageUrl(CF_IMAGES.heroImageId);

export const PUBLISHED_DATE = '2026-07-07';
export const MODIFIED_DATE = '2026-09-28';

/** Asking price for Product/Offer structured data (USD). */
export const DOMAIN_PRICE = {
  price: '45000.00',
  minPrice: 25000,
  maxPrice: 45000,
  currency: 'USD',
} as const;

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent('sdl.today Domain Acquisition Inquiry')}&body=${encodeURIComponent('Hello,\n\nI am interested in acquiring sdl.today.\n\nIntended use:\nBudget range:\nTimeline:\n\nThank you.')}`;

export const FAQS = [
  {
    question: 'Is sdl.today available for purchase?',
    answer:
      'Yes. sdl.today is a premium domain available for private acquisition. Serious buyers can inquire by email for pricing, escrow, and transfer logistics.',
  },
  {
    question: 'What is sdl.today best used for?',
    answer:
      'It is ideal for Scottsdale-focused news, sports coverage, political commentary, events calendars, newsletters, podcasts, or a full local media brand that needs a short, timely name.',
  },
  {
    question: 'Why is a .today domain valuable for local media?',
    answer:
      'The .today TLD signals urgency and current events. Combined with the SDL abbreviation for Scottsdale, the name instantly communicates “Scottsdale Today” — strong branding for daily coverage and conversation.',
  },
  {
    question: 'How does the acquisition process work?',
    answer:
      'Contact sales@desertrich.com with your intended use and budget. We respond within 24–48 hours. Transfers can be completed through a reputable escrow service for buyer and seller protection.',
  },
  {
    question: 'What price range should buyers expect?',
    answer:
      'Comparable short premium .today domains in strong local markets typically trade in the mid five figures. Exact pricing depends on intended use and offer terms.',
  },
] as const;

export const SDL_PORTFOLIO = [
  { label: 'sdl.contact', href: 'https://sdl.contact', note: 'Scottsdale Directory' },
  { label: 'sdl.hair', href: 'https://sdl.hair', note: 'Premium Hair Domain' },
  { label: 'phx.beauty', href: 'https://phx.beauty', note: 'Phoenix Beauty' },
  { label: 'sdldwntwn.com', href: 'https://sdldwntwn.com', note: 'Downtown Scottsdale' },
  { label: 'sdl.life', href: 'https://sdl.life', note: 'Scottsdale Luxury Living' },
  { label: 'sdlrealtor.com', href: 'https://sdlrealtor.com', note: 'Scottsdale Realtor' },
  { label: 'sdl.rentals', href: 'https://sdl.rentals', note: 'Scottsdale Rentals' },
  { label: 'sdlreo.com', href: 'https://sdlreo.com', note: 'Scottsdale REO' },
  { label: 'sdl.space', href: 'https://sdl.space', note: 'Scottsdale Storage & Events' },
] as const;
