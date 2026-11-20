import { useEffect, useState } from 'react'

import { CookieToggle } from '@/components/layout/CookieToggle'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cookiesCopy } from '@/content/cookies'
import { useConsent } from '@/hooks/useConsent'

export function CookiePreferencesDialog() {
  const {
    preferencesOpen,
    closePreferences,
    consent,
    savePreferences,
    acceptAll,
  } = useConsent()
  const [analytics, setAnalytics] = useState(consent?.analytics ?? false)

  useEffect(() => {
    if (preferencesOpen) {
      setAnalytics(consent?.analytics ?? false)
    }
  }, [preferencesOpen, consent?.analytics])

  return (
    <Dialog
      open={preferencesOpen}
      onOpenChange={(open) => {
        if (!open) closePreferences()
      }}
    >
      <DialogContent className="max-w-[440px] rounded-none border-line p-0 sm:rounded-none">
        <DialogHeader className="space-y-2 border-b border-line px-6 py-5 text-left">
          <DialogTitle className="font-serif text-2xl font-normal text-navy">
            {cookiesCopy.dialogTitle}
          </DialogTitle>
          <DialogDescription className="text-sm leading-[1.6] text-muted">
            {cookiesCopy.dialogDescription}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5 px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p
                id="cookie-necessary-label"
                className="m-0 text-sm font-semibold text-navy"
              >
                {cookiesCopy.necessaryLabel}
              </p>
              <p className="m-0 mt-1 text-[13px] leading-[1.5] text-muted">
                {cookiesCopy.necessaryHint}
              </p>
            </div>
            <CookieToggle
              id="cookie-necessary"
              checked
              disabled
              labelledBy="cookie-necessary-label"
            />
          </div>

          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p
                id="cookie-analytics-label"
                className="m-0 text-sm font-semibold text-navy"
              >
                {cookiesCopy.analyticsLabel}
              </p>
              <p className="m-0 mt-1 text-[13px] leading-[1.5] text-muted">
                {cookiesCopy.analyticsHint}
              </p>
            </div>
            <CookieToggle
              id="cookie-analytics"
              checked={analytics}
              onCheckedChange={setAnalytics}
              labelledBy="cookie-analytics-label"
            />
          </div>
        </div>

        <DialogFooter className="gap-2.5 border-t border-line px-6 py-4 sm:justify-stretch">
          <Button
            type="button"
            variant="outline"
            className="w-full sm:flex-1"
            onClick={() => savePreferences(analytics)}
          >
            {cookiesCopy.save}
          </Button>
          <Button
            type="button"
            variant="primary"
            className="w-full sm:flex-1"
            onClick={acceptAll}
          >
            <ButtonLabel>{cookiesCopy.acceptAll}</ButtonLabel>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
