import { Fragment, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/sections/Label'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/sections/PageHero'
import { Seo } from '@/components/sections/Seo'
import {
  legalCopy,
  legalDocuments,
  getLegalDocument,
  type LegalBlock,
} from '@/content/legal'
import { heroes, legalPageTitles } from '@/content/heroes'
import { useConsent } from '@/hooks/useConsent'
import { cn } from '@/lib/utils'
import NotFound from '@/pages/NotFound'
import heroImage from '@/assets/images/hero-legales.jpg'

/** Interpreta **negritas** y [texto](enlace) dentro de los textos legales. */
function LegalInline({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const key = `${match.index}`
    if (match[1] !== undefined) {
      parts.push(<strong key={key}>{match[1]}</strong>)
    } else {
      const label = match[2] ?? ''
      const href = match[3] ?? ''
      parts.push(
        href.startsWith('/') ? (
          <Link key={key} to={href}>
            {label}
          </Link>
        ) : (
          <a key={key} href={href}>
            {label}
          </a>
        ),
      )
    }
    last = pattern.lastIndex
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

function LegalBlockView({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case 'p':
      return (
        <p>
          <LegalInline text={block.text} />
        </p>
      )
    case 'h3':
      return (
        <h3>
          <LegalInline text={block.text} />
        </h3>
      )
    case 'ul':
    case 'ol': {
      const List = block.type
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>
              <LegalInline text={item} />
            </li>
          ))}
        </List>
      )
    }
    case 'table':
      return (
        <div className="mb-6 overflow-x-auto border border-line">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm leading-[1.6]">
            <caption className="sr-only">{block.caption}</caption>
            <thead className="bg-tint">
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-semibold text-navy">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-line">
                  {row.map((cell, i) => (
                    <td key={i} className="px-4 py-3 align-top">
                      {i === 0 ? <span className="font-medium text-navy">{cell}</span> : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    default:
      return null
  }
}

export default function Legal() {
  const { pathname } = useLocation()
  const doc = getLegalDocument(pathname)
  const { openPreferences } = useConsent()
  const title = legalPageTitles[pathname] ?? doc?.label ?? 'Información legal'

  if (!doc) {
    return <NotFound />
  }

  return (
    <>
      <Seo title={title} path={pathname} />
      <PageHero
        badge={heroes.legal.badge}
        title={title}
        image={heroImage}
        imageClassName={heroes.legal.imageClassName}
        overlay={heroes.legal.overlay}
        titleClassName="text-[30px] md:text-[40px] lg:text-[52px] xl:text-[52px]"
      />

      {/* Chips documentos · solo &lt; lg · índice sticky: sin Reveal */}
      <div className="wrap pt-6 lg:hidden">
        <nav
          aria-label={legalCopy.docsNavAria}
          className="no-scrollbar -mr-5 flex gap-2 overflow-x-auto"
        >
          {legalDocuments.map((item) => {
            const active = item.path === pathname
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'ix-host inline-flex min-h-10 shrink-0 items-center px-3.5 text-[13px] font-medium no-underline',
                  active
                    ? 'bg-navy font-semibold text-white'
                    : 'bg-tint text-navy hover:text-brand',
                )}
              >
                {item.chipLabel}
              </Link>
            )
          })}
          <span className="w-1 shrink-0" aria-hidden="true" />
        </nav>
      </div>

      <section className="pb-[72px] pt-8 lg:pb-24 lg:pt-20">
        <div className="wrap flex flex-col items-start gap-0 lg:flex-row lg:gap-[72px]">
          {/* Aside documentos · lg+ · sticky: sin Reveal */}
          <aside className="sticky top-[120px] hidden w-full max-w-[290px] shrink-0 flex-col gap-1 lg:flex lg:flex-[1_1_240px]">
            <Label className="mb-2.5">{legalCopy.docsLabel}</Label>
            {legalDocuments.map((item) => {
              const active = item.path === pathname
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'ix-host px-4 py-3.5 text-left text-sm no-underline transition-colors',
                    active
                      ? 'bg-navy font-semibold text-white'
                      : 'bg-tint text-navy hover:text-brand',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </aside>

          <article className="article-prose min-w-0 w-full max-w-[760px] flex-[999_1_560px]">
            <Reveal index={0}>
              <Label className="mb-5 text-muted">
                {legalCopy.updatedPrefix} {doc.updatedAt}
              </Label>
            </Reveal>

            {doc.sections.map((section, i) => (
              <Reveal
                key={section.title ?? `intro-${i}`}
                index={Math.min(i + 1, 6)}
                className="article-prose-chunk"
              >
                {section.title ? <h2>{section.title}</h2> : null}
                {section.blocks.map((block, j) => (
                  <Fragment key={j}>
                    <LegalBlockView block={block} />
                  </Fragment>
                ))}
              </Reveal>
            ))}

            {doc.configureCookies ? (
              <Reveal index={doc.sections.length + 1} className="mt-8">
                <Button
                  type="button"
                  variant="outline"
                  onClick={openPreferences}
                >
                  {legalCopy.configureCookiesButton}
                </Button>
              </Reveal>
            ) : null}

            <Reveal
              index={doc.sections.length + (doc.configureCookies ? 2 : 1)}
              className="mt-10 flex flex-col gap-2 border-l-2 border-brand bg-tint px-5 py-5 text-sm leading-[1.7] text-ink lg:mt-12 lg:px-7 lg:py-6"
            >
              <Label>{legalCopy.clarificationsLabel}</Label>
              {legalCopy.clarifications.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </Reveal>
          </article>
        </div>
      </section>
    </>
  )
}
