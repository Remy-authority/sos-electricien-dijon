import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { breadcrumbJsonLd, jsonLdScript } from '@/lib/seo'

/**
 * Fil d'Ariane. Par défaut, posé sous le header fixe sur le fond crème ; en ton
 * `sombre`, posé DANS le bloc 1 photo des pages zone et prestation (texte clair,
 * sans marge haute ni fond). Émet aussi le BreadcrumbList JSON-LD correspondant.
 */
export function Breadcrumbs({
  items,
  tone = 'clair',
}: {
  items: { name: string; path: string }[]
  tone?: 'clair' | 'sombre'
}) {
  const sombre = tone === 'sombre'
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={sombre ? '' : 'border-b border-sand-200 bg-sand-100/70 pt-24 lg:pt-28'}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(items)) }}
      />
      <ol
        className={
          sombre
            ? 'flex flex-wrap items-center gap-1.5 text-[0.8rem] text-sand-300'
            : 'mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-6 py-4 text-sm text-sand-500 lg:px-10'
        }
      >
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {i > 0 && (
                <ChevronRight size={14} className={sombre ? 'text-sand-400/70' : 'text-sand-400'} aria-hidden="true" />
              )}
              {last ? (
                <span
                  className={`max-w-[22rem] truncate font-medium ${sombre ? 'text-sand-50' : 'text-ink-900'}`}
                  aria-current="page"
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={`transition-colors ${sombre ? 'hover:text-accent-300' : 'hover:text-brand-600'}`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
