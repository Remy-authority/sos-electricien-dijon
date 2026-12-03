import Link from 'next/link'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import type { Service } from '@/lib/content'

/**
 * Cartes de prestations FIXES (jamais un carrousel) : sous le bloc 1 des pages de
 * commune, et en « prestations liées » sur les pages de prestation. Cartes de même
 * hauteur ; un nombre impair met la dernière carte en pleine largeur.
 */
export function CartesPrestations({
  id,
  titre,
  services,
  fond = 'bg-sand-100',
}: {
  id: string
  titre: string
  services: Service[]
  fond?: string
}) {
  if (!services.length) return null
  const colonnes = services.length >= 4 ? 'lg:grid-cols-4' : services.length === 3 ? 'lg:grid-cols-3' : ''
  const impair = services.length % 2 === 1

  return (
    <section className={`${fond} py-6 lg:py-20`} aria-labelledby={id}>
      <div className={`mx-auto px-6 lg:px-10 ${services.length <= 2 ? 'max-w-4xl' : 'max-w-7xl'}`}>
        <h2 id={id} className="text-center text-[clamp(1.6rem,3vw,2.25rem)] leading-tight">
          {titre}
        </h2>
        <ul className={`mt-8 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-5 ${colonnes}`}>
          {services.map((s, i) => (
            <AnimatedSection
              as="li"
              key={s.slug}
              delay={(i % 4) * 0.06}
              className={impair && i === services.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}
            >
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col items-center rounded-lg border border-sand-200 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/50 hover:shadow-card-hover lg:items-start lg:p-7 lg:text-left"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-ink-950 text-brand-300">
                  <ServiceIcon icon={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg leading-snug">{s.navTitle}</h3>
                {s.bullets[0] && <p className="mt-2 text-sm leading-relaxed text-sand-600">{s.bullets[0]}</p>}
                <span className="mt-auto pt-5 text-sm font-medium text-brand-600 transition-colors group-hover:text-accent-500">
                  Voir la prestation
                  <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </AnimatedSection>
          ))}
        </ul>
      </div>
    </section>
  )
}
