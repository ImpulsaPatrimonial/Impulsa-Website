import { Link } from 'react-router-dom'

import { CookiePreferencesDialog } from '@/components/layout/CookiePreferencesDialog'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { cookiesCopy } from '@/content/cookies'
import { useConsent } from '@/hooks/useConsent'

export function CookieBanner() {
  const {
    bannerVisible,
    openPreferences,
    acceptAll,
    rejectAll,
  } = useConsent()

  return (
    <>
      {bannerVisible ? (
        <div
          data-hide-fab
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[70]"
        >
          <div
            role="region"
            aria-label={cookiesCopy.bannerAria}
            className="pointer-events-auto border-t-2 border-navy bg-white px-5 pt-5 shadow-[0_-10px_30px_rgba(12,28,52,0.12)] pb-safe md:border md:border-line md:border-t-2 md:border-t-navy md:shadow-[0_14px_40px_rgba(12,28,52,0.14)] md:mx-auto md:mb-8 md:max-w-wrap md:px-7 md:py-[26px] md:pb-[26px]"
          >
            <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between md:gap-5">
              <p className="m-0 max-w-[640px] text-[13px] leading-[1.6] text-ink md:text-sm md:leading-[1.7]">
                {cookiesCopy.textBeforeLink}
                <Link
                  to={cookiesCopy.policyHref}
                  className="font-semibold text-brand underline-offset-2 hover:underline"
                >
                  {cookiesCopy.policyLinkLabel}
                </Link>
                {cookiesCopy.textAfterLink}
              </p>

              {/* Móvil: Aceptar 100 % + Rechazar/Configurar 2 col · md: fila Configurar · Rechazar · Aceptar */}
              <div className="flex w-full flex-col gap-2.5 md:w-auto md:flex-row md:flex-wrap md:justify-end">
                <Button
                  type="button"
                  variant="primary"
                  className="w-full md:order-3 md:w-auto"
                  onClick={acceptAll}
                >
                  <ButtonLabel>{cookiesCopy.accept}</ButtonLabel>
                </Button>
                <div className="grid grid-cols-2 gap-2.5 md:contents">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full md:order-2 md:w-auto"
                    onClick={rejectAll}
                  >
                    {cookiesCopy.reject}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full md:order-1 md:w-auto"
                    onClick={openPreferences}
                  >
                    {cookiesCopy.configure}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <CookiePreferencesDialog />
    </>
  )
}
