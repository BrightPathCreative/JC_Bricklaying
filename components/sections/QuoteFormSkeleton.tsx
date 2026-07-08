import { GHL_FORM_HEIGHT } from '@/lib/ghl-form'

/** Placeholder shown until the deferred GHL iframe finishes loading. */
export function QuoteFormSkeleton() {
  return (
    <div
      className="absolute inset-0 z-10 flex flex-col gap-3 bg-white p-1"
      style={{ height: GHL_FORM_HEIGHT }}
      aria-hidden="true"
    >
      <div className="h-4 w-28 animate-pulse rounded bg-brand-grey/15" />
      <div className="h-10 animate-pulse rounded-md bg-brand-grey/10" />
      <div className="h-10 animate-pulse rounded-md bg-brand-grey/10" />
      <div className="h-10 animate-pulse rounded-md bg-brand-grey/10" />
      <div className="h-24 animate-pulse rounded-md bg-brand-grey/10" />
      <div className="mt-1 h-11 animate-pulse rounded-md bg-brand-orange/20" />
    </div>
  )
}
