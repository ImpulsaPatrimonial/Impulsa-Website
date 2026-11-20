/** Línea de 1 px dentro del `.wrap` (docs/15 §6). */
export function SectionDivider() {
  return (
    <div className="wrap" aria-hidden="true">
      <div className="h-px bg-line" />
    </div>
  )
}
