import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpLeft, Camera, MapPin, Phone } from 'lucide-react'
import { SERVICES, SERVICE_BY_SLUG, SITE, type ServiceSlug } from '@/lib/constants'
import {
  SERVICE_CONTENT,
  SERVICE_HERO,
  WHERE_JAMIE_WORKS,
  type ServiceLink,
} from '@/lib/services-content'
import { SERVICE_GALLERY } from '@/lib/service-gallery'
import { pageMetadata, PAGE_META } from '@/lib/metadata'
import { breadcrumbSchema, faqPageSchema, serviceSchema } from '@/lib/schema'
import { JsonLd } from '@/components/JsonLd'
import { Button } from '@/components/ui/Button'
import { FramedImage } from '@/components/ui/FramedImage'
import { Reveal } from '@/components/Reveal'
import { Breadcrumbs } from '@/components/sections/Breadcrumbs'
import { HeroBg } from '@/components/sections/HeroBg'
import { ServiceGallery } from '@/components/sections/ServiceGallery'
import { FAQAccordion } from '@/components/sections/FAQAccordion'
import { CTASection } from '@/components/sections/CTASection'
import { SuburbLinks } from '@/components/sections/SuburbLinks'

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

function getService(slug: string) {
  if (!(slug in SERVICE_CONTENT)) return null
  return {
    meta: SERVICE_BY_SLUG[slug as ServiceSlug],
    content: SERVICE_CONTENT[slug as ServiceSlug],
  }
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug)
  if (!service) return {}
  const meta = PAGE_META[params.slug as keyof typeof PAGE_META]
  return pageMetadata({ ...meta, path: `/services/${params.slug}` })
}

/** Hub-and-spoke signpost card linking to a related service page. */
function RelatedServiceCard({ link, direction }: { link: ServiceLink; direction: 'down' | 'up' }) {
  const target = SERVICE_BY_SLUG[link.slug]
  const Icon = direction === 'up' ? ArrowUpLeft : ArrowRight
  return (
    <Link
      href={`/services/${target.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-brand-grey/15 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-orange/40 hover:shadow-md md:p-7"
    >
      <h3 className="text-xl font-semibold text-brand-dark">{target.name}</h3>
      <p className="mt-2 flex-1 text-brand-grey">{link.blurb}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange-dark">
        {direction === 'up' ? 'Back to' : 'Explore'} {target.name}
        <Icon
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  )
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug)
  if (!service) notFound()

  const { meta, content } = service
  const gallery = SERVICE_GALLERY[meta.slug]
  // First N photos illustrate the detail blocks; the rest fill the gallery below.
  const blockImages = content.blocks.map((_, i) => gallery[i % gallery.length])
  const galleryImages = gallery.slice(content.blocks.length)
  const crumbs = [
    { name: 'Services', path: '/services' },
    { name: meta.breadcrumb, path: `/services/${meta.slug}` },
  ]
  // Blockwork pages use the brief's "Call Jamie" secondary CTA; other pages keep the site label.
  const callLabel = content.whereJamieWorks ? 'Call Jamie' : SITE.callLabel
  const jsonLd: object[] = [breadcrumbSchema(crumbs), faqPageSchema(content.faqs)]
  if (content.schema) {
    jsonLd.push(serviceSchema({ slug: meta.slug, name: meta.name, ...content.schema }))
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="grain-overlay relative isolate overflow-hidden bg-brand-dark">
        <HeroBg src={SERVICE_HERO[meta.slug].src} alt={SERVICE_HERO[meta.slug].alt} priority />
        <Breadcrumbs crumbs={crumbs} />
        <div className="container-bpc relative pb-16 pt-8 md:pb-24 md:pt-12">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">{meta.breadcrumb}</p>
            <h1 className="mt-3 text-4xl font-bold leading-[0.98] tracking-[-0.02em] text-white md:text-5xl lg:text-6xl">
              {content.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/85">{content.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Get My Free Quote</Button>
              <Button href={`tel:${SITE.phoneTel}`} variant="secondary">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {callLabel}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRO — extended opening copy (blockwork pages) */}
      {content.introParagraphs && (
        <section className="section-pad bg-white pb-0 md:pb-0">
          <div className="container-bpc">
            <Reveal className="max-w-3xl space-y-4 text-lg leading-relaxed text-brand-grey">
              {content.introParagraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* DETAIL BLOCKS — alternating image/text rows so photos and copy interleave */}
      <section className="section-pad bg-white">
        <div className="container-bpc">
          <Reveal className="max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight text-brand-dark md:text-3xl">
              {content.sectionHeading}
            </h2>
          </Reveal>
          <div className="mt-10 space-y-12 md:mt-14 md:space-y-16 lg:space-y-20">
            {content.blocks.map((b, i) => {
              const img = blockImages[i]
              const flip = i % 2 === 1
              return (
                <div
                  key={b.title}
                  className="grid items-center gap-6 md:gap-8 lg:grid-cols-2 lg:gap-14"
                >
                  <Reveal
                    direction={flip ? 'right' : 'left'}
                    className={flip ? 'lg:order-2' : undefined}
                  >
                    <FramedImage
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      frameClassName="relative aspect-[4/3] rounded-2xl"
                    />
                  </Reveal>
                  <Reveal
                    direction={flip ? 'left' : 'right'}
                    delay={80}
                    className={flip ? 'lg:order-1' : undefined}
                  >
                    <div className="rounded-2xl border border-brand-grey/15 bg-brand-light p-6 md:p-8">
                      <h3 className="text-xl font-semibold text-brand-dark md:text-2xl">
                        {b.title}
                      </h3>
                      <p className="mt-3 text-brand-grey">{b.body}</p>
                    </div>
                  </Reveal>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* HUB → SPOKES: child page signposts */}
      {content.children && (
        <section className="section-pad bg-brand-light">
          <div className="container-bpc">
            <Reveal className="max-w-3xl">
              <p className="eyebrow">Blockwork Services</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-brand-dark md:text-3xl">
                Looking for a Specific Type of Blockwork?
              </h2>
              <p className="mt-4 text-brand-grey">
                Two of the most common structural blockwork jobs Jamie takes on have their own
                pages with more detail, photos and answers to the questions homeowners ask most.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {content.children.map((link, i) => (
                <Reveal key={link.slug} delay={i * 80}>
                  <RelatedServiceCard link={link} direction="down" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROJECT GALLERY */}
      {galleryImages.length > 0 && (
        <section className="section-pad bg-brand-light">
          <div className="container-bpc">
            <Reveal className="max-w-3xl">
              <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-brand-dark md:text-3xl">
                <Camera className="h-7 w-7 text-brand-orange" aria-hidden="true" />
                {meta.breadcrumb}: Recent Projects
              </h2>
              <p className="mt-4 text-brand-grey">
                A selection of real {meta.breadcrumb.toLowerCase()} projects completed by Jamie
                across Melbourne&apos;s eastern suburbs. Tap any photo to view it larger.
              </p>
            </Reveal>
            <Reveal delay={80} className="mt-10">
              <ServiceGallery images={galleryImages} />
            </Reveal>
          </div>
        </section>
      )}

      {/* SPOKE → HUB: link back to the pillar page */}
      {content.parent && (
        <section className="section-pad bg-white pb-0 md:pb-0">
          <div className="container-bpc">
            <Reveal className="max-w-3xl">
              <p className="eyebrow">Part of Our Blocklaying Service</p>
              <div className="mt-4">
                <RelatedServiceCard link={content.parent} direction="up" />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* SERVICE AREAS */}
      <section className="section-pad bg-white">
        <div className="container-bpc">
          <Reveal className="max-w-3xl">
            <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-brand-dark md:text-3xl">
              <MapPin className="h-7 w-7 text-brand-orange" aria-hidden="true" />
              {content.whereJamieWorks ? WHERE_JAMIE_WORKS.heading : 'Service Areas'}
            </h2>
            {content.whereJamieWorks && (
              <p className="mt-4 text-lg leading-relaxed text-brand-dark">
                {WHERE_JAMIE_WORKS.body}
              </p>
            )}
            <p className="mt-4 text-brand-grey">{content.serviceAreas}</p>
            <SuburbLinks />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-white">
        <div className="container-bpc max-w-4xl">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-brand-dark md:text-3xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={80} className="mt-8">
            <FAQAccordion items={content.faqs} />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        heading="Ready to Get Started? Request a Free Quote Today."
        body="Tell Jamie about your project and he'll give you a straight quote and a straight answer. No obligation."
        callLabel={callLabel}
      />
    </>
  )
}
