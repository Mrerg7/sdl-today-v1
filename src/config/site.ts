export const SITE = {
  name: 'sdl.today',
  title: 'SDL.Today | Premium Domain for Scottsdale Current Events, Sports & Political Commentary',
  description:
    'SDL.Today — The premier .today domain for timely news, sports coverage, and local political commentary in Scottsdale, Arizona. Available for acquisition.',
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

/** Asking price for Product/Offer structured data (USD). */
export const DOMAIN_PRICE = {
  price: '45000.00',
  minPrice: 25000,
  maxPrice: 45000,
  currency: 'USD',
} as const;

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent('sdl.today Domain Acquisition Inquiry')}&body=${encodeURIComponent('Hello,\n\nI am interested in acquiring sdl.today.\n\nIntended use:\nBudget range:\n\nThank you.')}`;

export const SDL_PORTFOLIO = [
  { label: 'sdl.contact → Scottsdale Directory', href: 'https://sdl.contact' },
  { label: 'sdl.hair → Premium Hair Domain', href: 'https://sdl.hair' },
  { label: 'phx.beauty → Phoenix Beauty', href: 'https://phx.beauty' },
  { label: 'sdldwntwn.com → Downtown Scottsdale', href: 'https://sdldwntwn.com' },
  { label: 'sdl.life → Scottsdale Luxury Living', href: 'https://sdl.life' },
  { label: 'sdlrealtor.com → Scottsdale Realtor', href: 'https://sdlrealtor.com' },
  { label: 'sdl.rentals → Scottsdale Rentals', href: 'https://sdl.rentals' },
  { label: 'sdlreo.com → Scottsdale REO', href: 'https://sdlreo.com' },
  { label: 'sdl.space → Scottsdale Storage & Events', href: 'https://sdl.space' },
] as const;
