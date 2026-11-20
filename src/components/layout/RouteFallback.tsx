/**
 * Reserva altura de viewport mientras carga la ruta lazy.
 * Sin esto el footer se pinta arriba y luego baja → CLS ~0.6.
 */
export function RouteFallback() {
  return (
    <div
      className="flex min-h-[100svh] w-full items-center justify-center text-sm text-muted"
      aria-busy="true"
      aria-live="polite"
    >
      Cargando…
    </div>
  )
}
