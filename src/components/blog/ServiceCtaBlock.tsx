import { Link } from 'react-router-dom'

import { Label } from '@/components/sections/Label'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { blogArticle } from '@/content/blog'

type ServiceCtaBlockProps = {
  label: string
  href: string
}

export function ServiceCtaBlock({ label, href }: ServiceCtaBlockProps) {
  return (
    <div className="flex flex-col gap-3.5 border border-line border-l-2 border-l-brand px-[22px] py-[22px] md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-5 md:px-8 md:py-7">
      <div className="flex max-w-[420px] flex-col gap-1.5">
        <Label>{label}</Label>
        <span className="font-serif text-xl leading-[1.35] text-navy md:text-[21px]">
          {blogArticle.serviceCtaTitle}
        </span>
      </div>
      <Button asChild variant="primary" className="w-full md:w-auto">
        <Link to={href}>
          <ButtonLabel>{blogArticle.serviceCtaButton}</ButtonLabel>
        </Link>
      </Button>
    </div>
  )
}
