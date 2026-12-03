import Link from 'next/link'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import type { Service } from '@/lib/content'

/**
 * Prestations de l'accueil (refait le 03/12/2026, Rémy : « version mobile, c'est cata ») :
 * huit cartes FIXES de même hauteur, jamais un carrousel. Deux par rangée au téléphone
 * (icône dessinée + nom), quatre par rangée sur ordinateur avec la première précision.
 */
export function Services({ services }: { services: Service[] }) {
  if (!services.length) return null

  return (
    <section id="prestations" className="bg-sand-100 py-12 lg:py-28" aria-labelledby="prestations-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-500">Nos prestations</p>
          <h2 id="prestations-title" className="mt-4 text-[clamp(1.8rem,4vw,3.25rem)] leading-[1.1]">
            Huit interventions,
            <span className="text-gradient-ink italic"> un seul métier</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-sand-600 lg:text-lg">
            De l&apos;urgence du dimanche soir au tableau à reprendre entièrement, chaque situation a sa page.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {services.map((s, i) => (
            <AnimatedSection as="li" key={s.slug} delay={(i % 4) * 0.06}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col items-center rounded-lg border border-sand-200 bg-white px-3 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/50 hover:shadow-card-hover lg:items-start lg:p-7 lg:text-left"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ink-950 text-brand-300 transition-colors group-hover:text-accent-300 lg:h-12 lg:w-12">
                  <ServiceIcon icon={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-[0.95rem] leading-snug lg:mt-5 lg:text-lg">{s.navTitle}</h3>
                {s.bullets[0] && (
                  <p className="mt-2 hidden text-sm leading-relaxed text-sand-600 lg:block">{s.bullets[0]}</p>
                )}
                <span className="mt-auto hidden pt-5 text-sm font-medium text-brand-600 transition-colors group-hover:text-accent-500 lg:inline">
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
