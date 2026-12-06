import {
  BrickWall,
  Fence,
  Flame,
  Home as HomeIcon,
  Landmark,
  Layers,
  Palette,
  Warehouse,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { SERVICE_HERO } from '@/lib/services-content'

export interface ServiceCardData {
  title: string
  href: string
  Icon: LucideIcon
  image: string
  imageAlt?: string
  description: string
}

/** Shared service cards — canonical order and names (brief section 4), used on the homepage and area pages. */
export const SERVICE_CARDS: ServiceCardData[] = [
  {
    title: 'Outdoor Fireplaces & Pizza Ovens',
    href: '/services/outdoor-fireplaces-pizza-ovens',
    Icon: Flame,
    image: '/images/hero/service-outdoor-fireplaces-pizza-ovens.jpg',
    imageAlt: SERVICE_HERO['outdoor-fireplaces-pizza-ovens'].alt,
    description:
      'A properly built outdoor fireplace or pizza oven is one of the best investments you can make in your backyard. JC Brick & Blocklaying builds both to last, with full supply and install, matched to your space.',
  },
  {
    title: 'Blocklaying & Structural Blockwork',
    href: '/services/blocklaying-blockwork',
    Icon: Layers,
    image: '/images/blockwork/structural-blockwork-wall-steel-beams-melbourne-01.jpg',
    imageAlt:
      'Tall structural block wall with steel beams and scaffolding, structural blockwork, Melbourne',
    description:
      "Blocklaying is half the name on the truck. Core-filled, steel-reinforced besser block walls built to the engineer's drawings: retaining walls, garage and basement walls, and structural walls across Melbourne. Full supply and install.",
  },
  {
    title: 'Block Retaining Walls',
    href: '/services/block-retaining-walls',
    Icon: BrickWall,
    image: '/images/hero/service-block-retaining-walls.jpg',
    imageAlt: SERVICE_HERO['block-retaining-walls'].alt,
    description:
      'Big or small, every retaining and dividing wall is built to hold. Concrete core fill, steel reinforcement, and the kind of attention to detail that prevents problems down the track.',
  },
  {
    title: 'Garage & Basement Blockwork',
    href: '/services/garage-basement-blockwork',
    Icon: Warehouse,
    image: '/images/blockwork/basement-block-wall-core-filled-melbourne-01.jpg',
    imageAlt:
      'Basement block wall with open cores beside timber floor framing and waterproof membrane, basement blockwork, Melbourne',
    description:
      "Garage, basement and below-ground walls in core-filled, reinforced block. Built to the engineer's drawings and council requirements, with the waterproofing detail done right.",
  },
  {
    title: 'Remedial Brickwork & Crack Stitching',
    href: '/services/remedial-brickwork',
    Icon: Wrench,
    image: '/images/hero/service-remedial-brickwork.jpg',
    imageAlt: SERVICE_HERO['remedial-brickwork'].alt,
    description:
      "Cracked brickwork doesn't fix itself. Jamie's remedial work, including specialist crack stitching, addresses the cause, not just the symptom.",
  },
  {
    title: 'Custom Mortar Matching',
    href: '/services/custom-mortar-matching',
    Icon: Palette,
    image: '/images/services/custom-mortar-matching/custom-matched-mortar-joints-elsternwick.jpg',
    imageAlt:
      'Custom matched mortar joints blended into existing brickwork, mortar matching, Elsternwick',
    description:
      "80 custom mortar colours. If you're restoring heritage brickwork or extending an existing structure, getting the mortar right matters. Jamie has the tools, and the eye, to match it.",
  },
  {
    title: 'Heritage Brickwork Restoration',
    href: '/services/heritage-brickwork-restoration',
    Icon: Landmark,
    image: '/images/hero/service-heritage-brickwork-restoration.jpg',
    imageAlt: SERVICE_HERO['heritage-brickwork-restoration'].alt,
    description:
      "Restoring a period home takes an eye for the original work. With 21 years on heritage homes and 80 custom mortar colours, old brickwork is matched so well you can't see the join.",
  },
  {
    title: 'Feature Walls & Front Fences',
    href: '/services/feature-walls-front-fences',
    Icon: Fence,
    image: '/images/services/feature-walls-front-fences/long-block-front-fence-caulfield-south.jpg',
    imageAlt: 'Long block front fence running the width of a property, front fences, Caulfield South',
    description:
      'From internal feature walls to architectural front fences, statement brickwork that sets the tone for the whole property. Full supply and install, matched to your home.',
  },
  {
    title: 'New Builds & Architectural Brickwork',
    href: '/services/new-builds-architectural-brickwork',
    Icon: HomeIcon,
    image: '/images/services/new-builds-architectural-brickwork/04.jpg',
    imageAlt: SERVICE_HERO['new-builds-architectural-brickwork'].alt,
    description:
      "Jamie takes on new residential builds and architectural brickwork across Melbourne's east. Every enquiry is assessed on its own merits, so get in touch to discuss your project.",
  },
]
