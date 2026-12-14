type PageLoadingProps = {
  label?: string
  /** Brand mark path in `public/` (default Harrisons mark). */
  markSrc?: string
}

/** Full-viewport fade overlay with spinning brand mark. Use for page-level loads. */
export function PageLoading({
  label = 'Loading…',
  markSrc = '/harrisons-mark.png',
}: PageLoadingProps) {
  return (
    <div className="page-loading" role="status" aria-live="polite" aria-busy="true">
      <div className="page-loading__backdrop" aria-hidden="true" />
      <div className="page-loading__center">
        <img className="page-loading__logo" src={markSrc} alt="" width={56} height={56} />
        <span className="page-loading__label">{label}</span>
      </div>
    </div>
  )
}
