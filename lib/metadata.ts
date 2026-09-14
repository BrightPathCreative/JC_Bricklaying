import type { Metadata } from 'next'
import { SITE } from './constants'

interface PageMetaInput {
  title: string
  description: string
  /** Path beginning with '/'. Home is '/'. */
  path: string
  /** OG image path under /public, defaults to the homepage OG. */
  ogImage?: string
}

/**
 * Build a complete Metadata object for a page, with canonical + Open Graph.
 * Title/description strings must be passed verbatim from the SEO spec.
 */
export function pageMetadata({
  title,
  description,
  path,
  ogImage = '/images/og/home.jpg',
}: PageMetaInput): Metadata {
  const canonical = path === '/' ? SITE.url : `${SITE.url}${path}`

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE.shortName,
      locale: 'en_AU',
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

/** Exact, approved per-page title + description strings (do not alter). */
export const PAGE_META = {
  home: {
    title: 'Bricklayer & Blocklayer Melbourne | JC Brick & Blocklaying',
    description:
      "Bricklayer and blocklayer across Melbourne's east. Structural blockwork, retaining walls, fireplaces and heritage restoration. 21 yrs exp. Free quotes.",
    ogImage: '/images/og/home.jpg',
  },
  about: {
    title: 'About JC Brick & Blocklaying | Bricklayer Melbourne',
    description:
      "21 years of bricklaying across Melbourne's east. JC Brick & Blocklaying — award-winning, owner-run by Jamie, fully insured, no subcontracting.",
    ogImage: '/images/og/about.jpg',
  },
  services: {
    title: 'Bricklaying & Blocklaying Services Melbourne | JC Brick',
    description:
      'Full range of bricklaying and blocklaying services across Melbourne. Structural blockwork, retaining walls, fireplaces, heritage restoration. Free quotes.',
    ogImage: '/images/og/services.jpg',
  },
  'outdoor-fireplaces-pizza-ovens': {
    title: 'Outdoor Fireplaces Melbourne | JC Brick & Blocklaying',
    description:
      "Custom outdoor fireplaces & pizza ovens across Melbourne's eastern suburbs. Full supply & install. 21 yrs exp. Fully insured. Free quotes.",
    ogImage: '/images/og/outdoor-fireplaces-pizza-ovens.jpg',
  },
  'blocklaying-blockwork': {
    title: 'Blocklayer Melbourne | Structural Blockwork & Besser Block',
    description:
      'Structural blocklaying across Melbourne. Core-filled and reinforced besser block, retaining walls, garage and basement walls. Fully insured. Free quotes.',
    ogImage: '/images/og/blocklaying-blockwork.jpg',
  },
  'block-retaining-walls': {
    title: 'Block Retaining Walls Melbourne | JC Brick & Blocklaying',
    description:
      'Structural block retaining and dividing walls across Melbourne. Concrete core fill, steel reinforcement, full supply and install. Fully insured.',
    ogImage: '/images/og/block-retaining-walls.jpg',
  },
  'garage-basement-blockwork': {
    title: 'Garage & Basement Blockwork Melbourne | JC Brick',
    description:
      'Structural garage and basement blockwork across Melbourne. Core-filled, steel reinforced besser block built to engineering spec. Fully insured.',
    ogImage: '/images/og/garage-basement-blockwork.jpg',
  },
  'remedial-brickwork': {
    title: 'Remedial Brickwork Melbourne | JC Brick & Blocklaying',
    description:
      "Specialist crack stitching & masonry repairs across Melbourne's eastern suburbs. 21 yrs exp. Fully insured. No subcontracting. Free quotes.",
    ogImage: '/images/og/remedial-brickwork.jpg',
  },
  'custom-mortar-matching': {
    title: 'Custom Mortar Matching Melbourne | JC Brick & Blocklaying',
    description:
      "80 custom mortar colours. Exact heritage & restoration matching across Melbourne's eastern suburbs. Fully insured. Request a free quote today.",
    ogImage: '/images/og/custom-mortar-matching.jpg',
  },
  'heritage-brickwork-restoration': {
    title: 'Heritage Brickwork Restoration Melbourne | JC Brick & Blocklaying',
    description:
      'Facade restoration, crack stitching and dampcourse rectification on period homes. 80 custom mortar colours for an exact match. Fully insured.',
    ogImage: '/images/og/heritage-brickwork-restoration.jpg',
  },
  'feature-walls-front-fences': {
    title: 'Feature Walls & Front Fences Melbourne | JC Brick & Blocklaying',
    description:
      "Custom brick feature walls and front fences, from simple to architectural. Full supply and install across Melbourne's eastern suburbs.",
    ogImage: '/images/og/feature-walls-front-fences.jpg',
  },
  'new-builds-architectural-brickwork': {
    title: 'New Builds & Architectural Brickwork Melbourne | JC Brick & Blocklaying',
    description:
      "New residential builds & architectural brickwork across Melbourne's east. Boutique builders & architects welcome. 21 yrs exp. Fully insured. Free quotes.",
    ogImage: '/images/og/new-builds-architectural-brickwork.jpg',
  },
  gallery: {
    title: 'Our Work | JC Brick & Blocklaying | Bricklayer Melbourne',
    description:
      "Gallery of bricklaying projects across Melbourne's east — fireplaces, retaining walls, heritage restoration & more. JC Brick & Blocklaying.",
    ogImage: '/images/og/gallery.jpg',
  },
  contact: {
    title: 'Get a Free Quote | JC Brick & Blocklaying | Melbourne',
    description:
      "Request a free, no-obligation bricklaying quote across Melbourne's eastern suburbs. Jamie responds within 1 business day. Click to call today.",
    ogImage: '/images/og/contact.jpg',
  },
  faq: {
    title: 'FAQs | JC Brick & Blocklaying | Bricklayer Melbourne',
    description:
      'Frequently asked questions about JC Brick & Blocklaying — services, areas, pricing, insurance & more. Bricklayer Melbourne eastern suburbs.',
    ogImage: '/images/og/faq.jpg',
  },
} as const
