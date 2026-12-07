import { Outlet } from 'react-router-dom'

import { CookieBanner } from '@/components/layout/CookieBanner'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { WhatsAppFab } from '@/components/layout/WhatsAppFab'
import { Toaster } from '@/components/ui/sonner'
import { ConsentProvider } from '@/context/ConsentProvider'

export function SiteLayout() {
  return (
    <ConsentProvider>
      <div className="flex min-h-[100svh] flex-col bg-white font-sans text-ink">
        <ScrollToTop />
        <Navbar />
        <main className="flex min-h-[100svh] flex-1 flex-col">
          <Outlet />
        </main>
        <Footer />
        <WhatsAppFab />
        <CookieBanner />
        <Toaster />
      </div>
    </ConsentProvider>
  )
}
