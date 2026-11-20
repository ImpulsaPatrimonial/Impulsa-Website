import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

import { Reveal } from '@/components/motion/Reveal'
import { useHeroBgReveal } from '@/components/motion/useHeroBgReveal'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import heroVideo from '@/assets/video/hero-inicio.mp4'
import heroPoster from '@/assets/video/hero-inicio-poster.jpg'
import { cn } from '@/lib/utils'

const OVERLAY =
  'linear-gradient(180deg, rgba(12,28,52,.78) 0%, rgba(12,28,52,.38) 36%, rgba(12,28,52,.55) 62%, rgba(12,28,52,.94) 100%), linear-gradient(90deg, rgba(14,35,66,.55) 0%, rgba(14,35,66,.15) 60%, rgba(14,35,66,.35) 100%)'

const MEDIA_CLASS =
  'absolute inset-0 h-full w-full object-cover object-[64%_center] lg:object-[center_40%]'

export function HomeHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reducedMotion = useReducedMotion()
  const bgReveal = useHeroBgReveal()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const saveData =
      typeof navigator !== 'undefined' &&
      'connection' in navigator &&
      Boolean(
        (navigator as Navigator & { connection?: { saveData?: boolean } })
          .connection?.saveData,
      )

    if (reducedMotion || saveData) {
      video.pause()
      video.removeAttribute('src')
      video.load()
      return
    }

    video.muted = true
    video.defaultMuted = true
    const playPromise = video.play()
    if (playPromise) {
      playPromise.catch(() => {
        // Algunos navegadores bloquean autoplay; se queda el poster.
      })
    }
  }, [reducedMotion])

  return (
    <section
      data-hide-fab
      className="hero-home relative flex min-h-[100dvh] flex-col overflow-hidden text-white"
    >
      {reducedMotion ? (
        <img
          src={heroPoster}
          alt=""
          aria-hidden="true"
          className={cn(MEDIA_CLASS, bgReveal)}
          width={1920}
          height={1080}
        />
      ) : (
        <video
          ref={videoRef}
          className={cn(MEDIA_CLASS, bgReveal)}
          src={heroVideo}
          poster={heroPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: OVERLAY }}
      />

      <div className="wrap relative z-[2] mt-auto flex w-full flex-col justify-end gap-6 pb-10 pt-[100px] md:flex-row md:items-end md:justify-between md:gap-8 md:pb-16 md:pt-[120px] lg:gap-10 lg:pb-24 lg:pt-[200px]">
        {/* Columna ancha: a 64px “Cumplimiento con certeza” cabe en un renglón (≥ ~804 px) */}
        <div className="flex min-w-0 w-full flex-col gap-4 md:min-w-0 md:flex-1 md:gap-6">
          <Reveal variant="hero" index={0}>
            <span className="flex items-center gap-3.5 text-xs font-semibold uppercase tracking-eyebrow text-[rgba(255,255,255,0.88)]">
              <span
                aria-hidden="true"
                className="block h-px w-10 bg-[rgba(255,255,255,0.75)]"
              />
              Asesoría legal y fiscal desde 2012
            </span>
          </Reveal>
          <Reveal variant="hero" index={1} as="h1" className="h1-hero text-white">
            <span className="xl:whitespace-nowrap">Cumplimiento con certeza</span>{' '}
            <span className="xl:block">jurídica y patrimonial</span>
          </Reveal>
          <Reveal variant="hero" index={2}>
            <p className="lead m-0 max-w-[560px] text-[rgba(255,255,255,0.86)]">
              Prevención de Lavado de Dinero, Precios de Transferencia y Legal
              Corporativo para empresas y personas físicas con actividad
              empresarial en todo México.
            </p>
          </Reveal>
        </div>

        {/* Móvil: apilado · md tablet: fila · lg+: card arriba del CTA */}
        <div className="flex w-full flex-col items-stretch gap-3 md:w-auto md:shrink-0 md:flex-row md:items-stretch md:gap-4 lg:w-[300px] lg:flex-col lg:gap-[18px]">
          <Reveal variant="hero" index={3}>
            <div className="flex w-full items-center gap-4 border border-[rgba(255,255,255,0.22)] bg-[rgba(255,255,255,0.08)] px-5 py-4 backdrop-blur-[10px] md:gap-[18px] md:px-[22px] md:py-[18px]">
              <span className="font-serif text-[40px] leading-none text-white md:text-[48px]">
                14
              </span>
              <span className="text-[13px] leading-[1.5] text-[rgba(255,255,255,0.88)]">
                años acompañando a empresas
                <br />
                en México y el extranjero
              </span>
            </div>
          </Reveal>
          <Reveal variant="hero" index={4}>
            <Button
              asChild
              variant="white"
              className="min-h-12 w-full md:min-h-14 md:w-auto lg:w-full"
            >
              <Link to="/contacto">
                <ButtonLabel>Solicitar asesoría</ButtonLabel>
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
