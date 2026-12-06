import type { ServiceSlug } from './constants'

export interface GalleryItem {
  src: string
  alt: string
  /** Intrinsic size; set for the blockwork photos so the grid reserves the right space. */
  width?: number
  height?: number
}

/**
 * Per-service project galleries. Images are sourced from Jamie's own job
 * photos, watermark-cropped and optimised into /public/images/services/<slug>/.
 * Alt text rotates through descriptive, SEO-friendly phrases (subject +
 * descriptor) and is suffixed with the brand + service area for relevance.
 */
type BlockworkSlug = 'blocklaying-blockwork' | 'block-retaining-walls' | 'garage-basement-blockwork'
type LegacySlug = Exclude<ServiceSlug, BlockworkSlug>

const GALLERY_META: Record<LegacySlug, { count: number; phrases: string[] }> = {
  'outdoor-fireplaces-pizza-ovens': {
    count: 20,
    phrases: [
      'custom outdoor brick fireplace built in a backyard',
      'wood-fired brick pizza oven with chimney',
      'outdoor entertaining area with built-in fireplace',
      'rendered outdoor fireplace with timber mantel',
      'freestanding brick pizza oven feature',
      'outdoor fireplace and chimney detail',
      'brick fireplace surround and hearth finish',
    ],
  },
  'remedial-brickwork': {
    count: 19,
    phrases: [
      'crack stitching repair to cracked brickwork',
      'remedial brickwork repair on a brick wall',
      'helical bar crack stitching installation',
      'repointed and reinstated mortar joints',
      'rebuilt section of damaged brickwork',
      'dampcourse rectification on a brick wall',
      'structural brick crack repair detail',
    ],
  },
  'custom-mortar-matching': {
    count: 18,
    phrases: [
      'custom matched mortar blended into existing brickwork',
      'mortar colour sample card against a brick wall',
      'tuck-pointed brickwork with matched mortar',
      'mortar colour chart used for an exact match',
      'restored brick joint with colour-matched mortar',
      'new brickwork blended seamlessly with old',
      'mortar matching test on heritage brick',
    ],
  },
  'heritage-brickwork-restoration': {
    count: 20,
    phrases: [
      'heritage brickwork restoration on a period home',
      'restored Victorian-era brick facade',
      'tuck-pointing and repointing on heritage brick',
      'matched brick repair on an old chimney',
      'period home brick wall restoration',
      'heritage facade brick and mortar reinstatement',
      'restored decorative heritage brick detail',
    ],
  },
  'feature-walls-front-fences': {
    count: 20,
    phrases: [
      'architectural brick feature wall on a modern home',
      'brick front fence with rendered piers',
      'face brick feature entry columns',
      'internal brick feature wall detail',
      'brick and block front boundary fence',
      'statement brick frontage on a new build',
      'feature brick pillar and letterbox',
    ],
  },
  'new-builds-architectural-brickwork': {
    count: 20,
    phrases: [
      'architectural brickwork on a new residential build',
      'face brick walls on a new house under construction',
      'precision bricklaying on a modern home facade',
      'new build brick wall with clean mortar joints',
      'architectural masonry detail on a contemporary home',
      'bricklaying in progress on a new residential project',
      'finished face brickwork on a new build',
    ],
  },
}

const SUFFIX = 'JC Brick & Blocklaying — bricklayer Melbourne eastern suburbs'

function build(slug: LegacySlug): GalleryItem[] {
  const { count, phrases } = GALLERY_META[slug]
  return Array.from({ length: count }, (_, i) => {
    const num = String(i + 1).padStart(2, '0')
    const phrase = phrases[i % phrases.length]
    return {
      src: `/images/services/${slug}/${num}.jpg`,
      alt: `${phrase} — ${SUFFIX}`,
    }
  })
}

/**
 * November 2026 job photography. These are specific, named shots with alt text
 * written to the photo rather than rotated from a phrase list, so they lead each
 * gallery and pair with the page's detail blocks in order. The older numbered
 * photos follow them and fill the project gallery below.
 */
const NEW_PHOTOS: Partial<Record<LegacySlug, GalleryItem[]>> = {
  'remedial-brickwork': [
    {
      src: '/images/services/remedial-brickwork/helical-bar-crack-stitching-grout-bayswater.jpg',
      alt: 'Helical bar bedded into grout across a cracked brick wall, crack stitching, Bayswater',
      width: 825,
      height: 1100,
    },
    {
      src: '/images/services/remedial-brickwork/acrow-props-supporting-brickwork-bayswater.jpg',
      alt: 'Acrow props supporting brickwork while a wall section is repaired, remedial brickwork, Bayswater',
      width: 900,
      height: 1200,
    },
    {
      src: '/images/services/remedial-brickwork/grinding-out-cracked-mortar-joint-heathmont.jpg',
      alt: 'Grinding out a cracked mortar joint ready for reinstatement, mortar removal, Heathmont',
      width: 900,
      height: 1200,
    },
    {
      src: '/images/services/remedial-brickwork/stepped-crack-in-brick-wall-heathmont.jpg',
      alt: 'Stepped crack running through a brick wall before assessment, structural masonry, Heathmont',
      width: 900,
      height: 1200,
    },
  ],
  'custom-mortar-matching': [
    {
      src: '/images/services/custom-mortar-matching/mortar-removal-rising-damp-croydon.jpg',
      alt: 'Mortar raked out of a brick wall affected by rising damp, on-site assessment, Croydon',
      width: 604,
      height: 804,
    },
    {
      src: '/images/services/custom-mortar-matching/custom-matched-mortar-joints-elsternwick.jpg',
      alt: 'Custom matched mortar joints blended into existing brickwork, mortar matching, Elsternwick',
      width: 900,
      height: 1200,
    },
    {
      src: '/images/services/custom-mortar-matching/repointed-brickwork-matched-mortar-elsternwick.jpg',
      alt: 'Repointed brickwork with colour-matched mortar beside the original joints, mortar matching, Elsternwick',
      width: 825,
      height: 1100,
    },
    {
      src: '/images/services/custom-mortar-matching/repointed-brick-wall-finished-croydon.jpg',
      alt: 'Finished repointed brick wall with matched mortar throughout, custom mortar matching, Croydon',
      width: 900,
      height: 1200,
    },
  ],
  'heritage-brickwork-restoration': [
    {
      src: '/images/services/heritage-brickwork-restoration/heritage-building-scaffold-restoration-north-melbourne.jpg',
      alt: 'Scaffolding up the facade of a heritage building during brickwork restoration, North Melbourne',
      width: 900,
      height: 1200,
    },
    {
      src: '/images/services/heritage-brickwork-restoration/restored-heritage-brick-wall-elsternwick.jpg',
      alt: 'Restored heritage brick wall with matched mortar on a period home, heritage restoration, Elsternwick',
      width: 675,
      height: 1200,
    },
    {
      src: '/images/services/heritage-brickwork-restoration/heritage-brickwork-lintel-replacement-north-melbourne.jpg',
      alt: 'Lintel replacement in heritage brickwork with the wall supported above, heritage repairs, North Melbourne',
      width: 900,
      height: 1200,
    },
    {
      src: '/images/services/heritage-brickwork-restoration/damaged-heritage-brickwork-before-repair-elsternwick.jpg',
      alt: 'Deteriorated heritage brickwork at the base of a period wall before repair, Elsternwick',
      width: 675,
      height: 1200,
    },
  ],
  'feature-walls-front-fences': [
    {
      src: '/images/services/feature-walls-front-fences/block-boundary-fence-caulfield-south.jpg',
      alt: 'Rendered block boundary fence built along a property line, feature walls, Caulfield South',
      width: 750,
      height: 1000,
    },
    {
      src: '/images/services/feature-walls-front-fences/long-block-front-fence-caulfield-south.jpg',
      alt: 'Long block front fence running the width of a property, front fences, Caulfield South',
      width: 825,
      height: 1100,
    },
    {
      src: '/images/services/feature-walls-front-fences/block-entrance-pillars-driveway-mt-martha.jpg',
      alt: 'Block entrance pillars framing a driveway, architectural detailing, Mount Martha',
      width: 900,
      height: 1200,
    },
    {
      src: '/images/services/feature-walls-front-fences/block-front-entrance-piers-kangaroo-ground.jpg',
      alt: 'Front entrance piers in block, supplied and installed, Kangaroo Ground',
      width: 900,
      height: 1200,
    },
  ],
}

/**
 * Blockwork pages (Blockwork Update brief, section 9). Filenames and alt text are
 * final and verbatim. The first N items illustrate the page's N detail blocks, in
 * order; the remainder fill the project gallery. Each photo appears once per page.
 */
const BLOCKWORK_GALLERY: Record<BlockworkSlug, GalleryItem[]> = {
  'blocklaying-blockwork': [
    {
      src: '/images/blockwork/core-filling-block-wall-concrete-hose-caulfield-south.jpg',
      alt: 'Concrete pumped down a hose to core fill a block wall, core-filled blockwork, Caulfield South',
      width: 900,
      height: 1200,
    },
    {
      src: '/images/blockwork/blocklayer-laying-besser-block-wall-melbourne-01.jpg',
      alt: 'Blocklayer laying a besser block wall with open cores along the top course, blocklaying, Melbourne',
      width: 966,
      height: 1288,
    },
    {
      src: '/images/blockwork/structural-block-wall-steel-lintels-melbourne-01.jpg',
      alt: 'Structural block wall with steel lintels and scaffolding, structural blockwork, Melbourne',
      width: 1050,
      height: 1400,
    },
    {
      src: '/images/blockwork/blocklaying-crew-structural-block-build-melbourne.jpg',
      alt: 'JC Brick & Blocklaying crew at a large structural block build, blocklaying, Melbourne',
      width: 1206,
      height: 904,
    },
    {
      src: '/images/blockwork/structural-blockwork-multi-storey-build-melbourne.jpg',
      alt: 'Block walls and concrete beams on a multi-storey build with scaffolding, structural blockwork, Melbourne',
      width: 966,
      height: 1288,
    },
    {
      src: '/images/blockwork/block-core-steel-reinforcement-close-up-melbourne.jpg',
      alt: 'Vertical steel reinforcement in block cores with stringline, core-filled blockwork, Melbourne',
      width: 1050,
      height: 1400,
    },
    {
      src: '/images/blockwork/besser-block-wall-under-construction-melbourne-01.jpg',
      alt: 'Blocklayer laying besser blocks on a tall wall from trestle planks, blocklaying, Melbourne',
      width: 1206,
      height: 904,
    },
    {
      src: '/images/blockwork/blocklaying-crew-levelling-block-wall-melbourne.jpg',
      alt: 'Blocklayers levelling a block wall course on site, blocklaying, Melbourne',
      width: 889,
      height: 1185,
    },
    {
      src: '/images/blockwork/blocklayer-finishing-block-wall-scaffold-melbourne.jpg',
      alt: 'Blocklayer finishing a block wall from scaffolding, blocklaying, Melbourne',
      width: 1050,
      height: 1400,
    },
    {
      src: '/images/blockwork/structural-blockwork-steel-starter-bars-melbourne-02.jpg',
      alt: 'Block walls with vertical steel starter bars and formwork, reinforced blockwork, Melbourne',
      width: 1200,
      height: 1180,
    },
    {
      src: '/images/blockwork/block-wall-base-course-steel-starters-caulfield-south.jpg',
      alt: 'Base course of a block wall set out over steel starter bars, reinforced blockwork, Caulfield South',
      width: 825,
      height: 1100,
    },
    {
      src: '/images/blockwork/core-filled-block-wall-steel-reinforcement-melbourne-01.jpg',
      alt: 'Core-filled block wall with vertical steel reinforcement and ag drain, reinforced blockwork, Melbourne',
      width: 752,
      height: 1003,
    },
  ],
  'block-retaining-walls': [
    {
      src: '/images/blockwork/core-filled-block-retaining-wall-steel-melbourne-01.jpg',
      alt: 'Block retaining wall base courses with steel starter bars and drainage gravel, core-filled retaining wall, Melbourne',
      width: 752,
      height: 1003,
    },
    {
      src: '/images/blockwork/block-retaining-wall-drainage-gravel-melbourne.jpg',
      alt: 'Block retaining wall with open cores and drainage gravel on a garden bank, block retaining walls, Melbourne',
      width: 752,
      height: 1003,
    },
    {
      src: '/images/blockwork/block-retaining-wall-under-construction-melbourne-01.jpg',
      alt: 'Long block retaining wall under construction against a clay cut, block retaining walls, Melbourne',
      width: 966,
      height: 1288,
    },
    {
      src: '/images/blockwork/block-retaining-wall-cut-batter-melbourne-02.jpg',
      alt: 'Block retaining wall built against a cut batter with timber shoring and drainage, block retaining walls, Melbourne',
      width: 1050,
      height: 1400,
    },
    {
      src: '/images/blockwork/tiered-block-retaining-wall-backyard-melbourne.jpg',
      alt: 'Tiered block retaining wall in a backyard, block retaining walls, Melbourne',
      width: 818,
      height: 1090,
    },
    {
      src: '/images/blockwork/finished-block-retaining-wall-melbourne-01.jpg',
      alt: 'Long finished block retaining wall against an excavated batter, block retaining walls, Melbourne',
      width: 1200,
      height: 1040,
    },
    {
      src: '/images/blockwork/stepped-block-retaining-wall-corner-melbourne.jpg',
      alt: 'Stepped block retaining wall corner with drainage and membrane, block retaining walls, Melbourne',
      width: 1050,
      height: 1400,
    },
    {
      src: '/images/blockwork/finished-block-retaining-wall-garden-steps-melbourne.jpg',
      alt: 'Finished block retaining wall alongside concrete garden steps, block retaining walls, Melbourne',
      width: 966,
      height: 1288,
    },
  ],
  'garage-basement-blockwork': [
    {
      src: '/images/blockwork/besser-block-garage-wall-boundary-box-hill.jpg',
      alt: 'Besser block garage wall built along a boundary, garage blockwork, Box Hill',
      width: 900,
      height: 1200,
    },
    {
      src: '/images/blockwork/basement-block-wall-core-filled-melbourne-01.jpg',
      alt: 'Basement block wall with open cores beside timber floor framing and waterproof membrane, basement blockwork, Melbourne',
      width: 818,
      height: 1090,
    },
    {
      src: '/images/blockwork/steel-reinforcement-in-block-core-box-hill.jpg',
      alt: 'Vertical steel reinforcement standing in an open block core before core filling, reinforced blockwork, Box Hill',
      width: 900,
      height: 1200,
    },
    {
      src: '/images/blockwork/block-garage-wall-pier-melbourne.jpg',
      alt: 'Block garage wall with integrated pier, garage blockwork, Melbourne',
      width: 1050,
      height: 1400,
    },
    {
      src: '/images/blockwork/garage-block-wall-under-construction-melbourne-01.jpg',
      alt: 'Elevated view along a garage block wall under construction, garage blockwork, Melbourne',
      width: 966,
      height: 1288,
    },
    {
      src: '/images/blockwork/garage-block-wall-base-courses-melbourne-02.jpg',
      alt: 'Base courses of a garage block wall along a boundary with blocks stacked ready, garage blockwork, Melbourne',
      width: 889,
      height: 1185,
    },
    {
      src: '/images/blockwork/garage-block-wall-perspective-box-hill.jpg',
      alt: 'Looking down the length of a finished garage block wall, garage blockwork, Box Hill',
      width: 675,
      height: 1200,
    },
    {
      src: '/images/blockwork/garage-block-wall-base-courses-membrane-box-hill.jpg',
      alt: 'Base courses of a garage block wall with waterproof membrane behind, garage blockwork, Box Hill',
      width: 825,
      height: 1100,
    },
    {
      src: '/images/blockwork/besser-block-garage-wall-melbourne-01.jpg',
      alt: 'Tall besser block garage wall corner under construction, garage blockwork, Melbourne',
      width: 1050,
      height: 1400,
    },
    {
      src: '/images/blockwork/besser-block-wall-open-cores-garage-melbourne.jpg',
      alt: 'Besser blocks with open cores on top of a garage wall at scaffold level, garage blockwork, Melbourne',
      width: 966,
      height: 1288,
    },
  ],
}

/**
 * Pages refreshed with November photography are capped at this many images, so the
 * new work leads and the long tail of older numbered photos drops off. The files
 * stay in /public; raise the cap to bring more of them back.
 */
const REFRESHED_PAGE_IMAGE_CAP = 14

/** November photos lead, older numbered photos follow. */
function withNew(slug: LegacySlug): GalleryItem[] {
  const fresh = NEW_PHOTOS[slug]
  if (!fresh) return build(slug)
  return [...fresh, ...build(slug).slice(0, REFRESHED_PAGE_IMAGE_CAP - fresh.length)]
}

export const SERVICE_GALLERY: Record<ServiceSlug, GalleryItem[]> = {
  'outdoor-fireplaces-pizza-ovens': withNew('outdoor-fireplaces-pizza-ovens'),
  ...BLOCKWORK_GALLERY,
  'remedial-brickwork': withNew('remedial-brickwork'),
  'custom-mortar-matching': withNew('custom-mortar-matching'),
  'heritage-brickwork-restoration': withNew('heritage-brickwork-restoration'),
  'feature-walls-front-fences': withNew('feature-walls-front-fences'),
  'new-builds-architectural-brickwork': withNew('new-builds-architectural-brickwork'),
}
