import type { Metadata } from 'next'
import {
  BrickWall,
  Fence,
  Flame,
  Landmark,
  Layers,
  Home as HomeIcon,
  Palette,
  Warehouse,
  Wrench,
} from 'lucide-react'
import { pageMetadata, PAGE_META } from '@/lib/metadata'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from '@/components/JsonLd'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { Reveal } from '@/components/Reveal'
import { Breadcrumbs } from '@/components/sections/Breadcrumbs'
import { HeroBg } from '@/components/sections/HeroBg'
import { CTASection } from '@/components/sections/CTASection'
import { SERVICE_HERO } from '@/lib/services-content'

export const metadata: Metadata = pageMetadata({ ...PAGE_META.services, path: '/services' })

const crumbs = [{ name: 'Services', path: '/services' }]

// Tiles follow the canonical service list and names (Blockwork Update brief, section 4).
const TILES = [
  {
    title: 'Outdoor Fireplaces & Pizza Ovens',
    href: '/services/outdoor-fireplaces-pizza-ovens',
    Icon: Flame,
    image: '/images/hero/service-outdoor-fireplaces-pizza-ovens.jpg',
    imageAlt: SERVICE_HERO['outdoor-fireplaces-pizza-ovens'].alt,
    description:
      "Custom outdoor fireplaces and pizza ovens built to suit your backyard. Full supply and install. Popular across the Yarra Valley and Melbourne's east.",
  },
  {
    title: 'Blocklaying & Structural Blockwork',
    href: '/services/blocklaying-blockwork',
    Icon: Layers,
    image: '/images/blockwork/structural-block-wall-steel-lintels-melbourne-01.jpg',
    imageAlt: 'Structural block wall with steel lintels and scaffolding, structural blockwork, Melbourne',
    description:
      "Core-filled, steel-reinforced besser block walls built to the engineer's drawings. Structural walls, retaining walls, garage and basement walls across Melbourne. Full supply and install.",
  },
  {
    title: 'Block Retaining Walls',
    href: '/services/block-retaining-walls',
    Icon: BrickWall,
    image: '/images/hero/service-block-retaining-walls.jpg',
    imageAlt: SERVICE_HERO['block-retaining-walls'].alt,
    description:
      "Structural retaining and dividing walls built with concrete core fill and steel reinforcement. Residential and builder projects across Melbourne's eastern suburbs.",
  },
  {
    title: 'Garage & Basement Blockwork',
    href: '/services/garage-basement-blockwork',
    Icon: Warehouse,
    image: '/images/blockwork/besser-block-garage-wall-melbourne-01.jpg',
    imageAlt: 'Tall besser block garage wall corner under construction, garage blockwork, Melbourne',
    description:
      'Garage, basement and below-ground block walls, core-filled and reinforced, built to engineer and council spec with the waterproofing detail done right.',
  },
  {
    title: 'Remedial Brickwork & Crack Stitching',
    href: '/services/remedial-brickwork',
    Icon: Wrench,
    image: '/images/hero/service-remedial-brickwork.jpg',
    imageAlt: SERVICE_HERO['remedial-brickwork'].alt,
    description:
      'Cracked, damaged, or failing brickwork repaired properly. Specialist crack stitching, dampcourse rectification, and mortar reinstatement.',
  },
  {
    // NOTE: New tile copy — pending sign-off from Sara (not in the original approved hub copy).
    title: 'Custom Mortar Matching',
    href: '/services/custom-mortar-matching',
    Icon: Palette,
    image: '/images/services/custom-mortar-matching/12.jpg',
    imageAlt: SERVICE_HERO['custom-mortar-matching'].alt,
    description:
      '80 custom mortar colours for an exact match on heritage, restoration, and repair work. On-site sampling before any job, so new brickwork blends seamlessly with old.',
  },
  {
    title: 'Heritage Brickwork Restoration',
    href: '/services/heritage-brickwork-restoration',
    Icon: Landmark,
    image: '/images/hero/service-heritage-brickwork-restoration.jpg',
    imageAlt: SERVICE_HERO['heritage-brickwork-restoration'].alt,
    description:
      "Facade restoration, crack stitching, and dampcourse rectification on period homes across Melbourne's eastern and inner suburbs. 80 custom mortar colours for an exact match, every time.",
  },
  {
    title: 'Feature Walls & Front Fences',
    href: '/services/feature-walls-front-fences',
    Icon: Fence,
    image: '/images/services/feature-walls-front-fences/04.jpg',
    imageAlt: SERVICE_HERO['feature-walls-front-fences'].alt,
    description:
      'Custom brick feature walls inside and out, plus front fences from simple rendered block to full architectural brick frontages. Mortar matched to your existing home where needed.',
  },
  {
    title: 'New Builds & Architectural Brickwork',
    href: '/services/new-builds-architectural-brickwork',
    Icon: HomeIcon,
    image: '/images/hero/service-new-builds-architectural-brickwork.jpg',
    imageAlt: SERVICE_HERO['new-builds-architectural-brickwork'].alt,
    description:
      "New house brickwork, brick extensions and architectural masonry for residential properties, assessed project by project. Jamie works directly with homeowners and architects across Melbourne's eastern suburbs.",
  },
]

export default function ServicesHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      {/* HERO */}
      <section className="grain-overlay relative isolate overflow-hidden bg-brand-dark">
        <HeroBg src="/images/hero/services.jpg" priority />
        <Breadcrumbs crumbs={crumbs} />
        <div className="container-bpc relative pb-16 pt-8 md:pb-24 md:pt-10">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Brick &amp; Block Services</p>
            <h1 className="mt-3 text-5xl font-bold leading-[0.95] tracking-[-0.02em] text-white md:text-6xl lg:text-7xl">
              Bricklaying &amp; Blocklaying Services Melbourne: Eastern Suburbs
            </h1>
            <p className="mt-5 text-lg text-white/80">
              JC Brick &amp; Blocklaying offers a focused range of bricklaying and structural
              blocklaying services across Melbourne&apos;s eastern suburbs. Jamie at JC handles every job personally, from
              the first quote through to the final clean-up. Full supply and install. 21 years
              experience. Fully insured.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SERVICE TILES */}
      <section className="section-pad bg-white">
        <div className="container-bpc">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-brand-dark md:text-3xl">
              Our Bricklaying &amp; Blocklaying Services
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TILES.map((tile, i) => (
              <Reveal key={tile.title} delay={(i % 3) * 80}>
                <ServiceCard {...tile} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        heading="Not Sure Which Service You Need?"
        body="Get in touch and Jamie will talk through your project. No obligation, no pressure. Just a straight answer from someone who knows the trade."
      />
    </>
  )
}
