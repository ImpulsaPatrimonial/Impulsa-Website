import { useEffect, useState } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Label } from '@/components/sections/Label'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { blogArticle } from '@/content/blog'
import type { TocItem } from '@/lib/article-html'
import { cn } from '@/lib/utils'

type ArticleTocProps = {
  items: TocItem[]
  title: string
  path: string
}

function TocLinks({
  items,
  activeId,
  touchFriendly = false,
}: {
  items: TocItem[]
  activeId: string | null
  touchFriendly?: boolean
}) {
  return (
    <nav aria-label={blogArticle.tocLabel} className="flex flex-col gap-1">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={cn(
            'border-l-2 border-transparent pl-3 text-sm text-ink no-underline hover:text-brand',
            touchFriendly ? 'flex min-h-11 items-center py-2.5' : 'py-2',
            activeId === item.id && 'border-brand font-semibold text-navy',
          )}
        >
          {item.text}
        </a>
      ))}
    </nav>
  )
}

export function ArticleToc({ items, title, path }: ArticleTocProps) {
  const [activeId, setActiveId] = useState<string | null>(items[0]?.id ?? null)

  useEffect(() => {
    if (items.length === 0) return

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const top = visible[0]
        if (top?.target.id) setActiveId(top.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [items])

  if (items.length === 0) return null

  return (
    <>
      {/* Base / md: “Contenido (N)” plegable, cerrado por defecto */}
      <div className="mb-8 w-full lg:hidden">
        <Accordion type="single" collapsible className="border border-line">
          <AccordionItem value="toc" className="border-0">
            <AccordionTrigger className="min-h-[52px] px-4 py-0 text-left text-[11px] font-semibold uppercase tracking-label text-brand hover:no-underline">
              {blogArticle.tocLabel} ({items.length})
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <TocLinks items={items} activeId={activeId} touchFriendly />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* lg+: aside sticky con TOC + compartir */}
      <aside className="sticky top-[120px] hidden w-full max-w-[220px] shrink-0 flex-col gap-1 lg:flex">
        <Label className="mb-2.5">{blogArticle.tocLabel}</Label>
        <TocLinks items={items} activeId={activeId} />
        <Label className="mb-2.5 mt-7">{blogArticle.shareLabel}</Label>
        <ShareButtons title={title} path={path} />
      </aside>
    </>
  )
}
