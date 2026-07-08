/**
 * Small trust caption overlaid on hero/feature imagery.
 * Renders the independence signal as crisp HTML text (AI image models render
 * text unreliably, so the caption lives here, not in the image file).
 *
 * Place inside a `relative` image wrapper, e.g.:
 * <div className="relative">
 *   <Image ... />
 *   <TrustCaption />
 * </div>
 */
export function TrustCaption({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-charcoal/55 to-transparent px-4 py-2 text-center ${className}`}
      aria-label="No school affiliation. No agency sponsorship. Updated 2026."
    >
      <p className="text-[11px] font-medium tracking-wide text-ivory/90 sm:text-xs">
        No school affiliation · No agency sponsorship · Updated 2026
      </p>
    </div>
  );
}