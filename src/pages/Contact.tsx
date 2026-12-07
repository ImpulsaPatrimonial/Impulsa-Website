import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { ContactChannels } from '@/components/contact/ContactChannels'
import { ContactForm } from '@/components/contact/ContactForm'
import { CoverageSection } from '@/components/contact/CoverageSection'
import { WhatsAppShortcut } from '@/components/contact/WhatsAppShortcut'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/sections/PageHero'
import { Seo } from '@/components/sections/Seo'
import { contactCopy } from '@/content/contact'
import { serviceOptions } from '@/content/form-options'
import { heroes } from '@/content/heroes'
import heroImage from '@/assets/images/hero-contacto.jpg'

export default function Contact() {
  const { badge, title, imageClassName, overlay } = heroes.contact
  const [searchParams] = useSearchParams()

  const serviceLabel = useMemo(() => {
    const slug = searchParams.get('servicio')
    if (!slug) return null
    return serviceOptions.find((o) => o.value === slug)?.label ?? null
  }, [searchParams])

  return (
    <>
      <Seo
        title="Contacto"
        description={contactCopy.seoDescription}
        path="/contacto"
      />
      <PageHero
        badge={badge}
        title={title}
        image={heroImage}
        imageClassName={imageClassName}
        overlay={overlay}
      />

      {/* Intro apilada en base · serif 26 en 2 col desde lg */}
      <section className="py-10 lg:pb-12 lg:pt-20">
        <div className="wrap flex flex-col gap-3 lg:grid lg:grid-cols-2 lg:items-end lg:gap-12">
          <Reveal
            index={0}
            as="p"
            className="m-0 text-lg leading-[1.6] text-navy lg:font-serif lg:text-[26px] lg:leading-[1.45]"
          >
            {contactCopy.introPrimary}
          </Reveal>
          <Reveal
            index={1}
            as="p"
            className="m-0 text-sm leading-[1.7] text-muted lg:border-l-2 lg:border-brand lg:pl-6 lg:text-[15px] lg:leading-[1.8]"
          >
            {contactCopy.introScope}
          </Reveal>
        </div>
      </section>

      <section className="pb-16 lg:pb-28">
        <div className="wrap mb-6 md:hidden">
          <Reveal>
            <WhatsAppShortcut serviceLabel={serviceLabel} />
          </Reveal>
        </div>
        <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          <Reveal
            index={0}
            className="min-w-0 flex-[999_1_600px] bg-tint px-5 py-7 md:p-10 lg:p-12"
          >
            <ContactForm />
          </Reveal>
          <ContactChannels serviceLabel={serviceLabel} />
        </div>
      </section>

      <CoverageSection />
    </>
  )
}
