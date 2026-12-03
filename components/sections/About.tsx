import Image from 'next/image'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import { siteConfig } from '@/config/site.config'
import { splitParagraphs } from '@/lib/text'

/**
 * Bloc « qui sommes-nous » (refait le 03/12/2026) : la photo de la prestation (un
 * tableau repris), plus aucun portrait ni citation d'une personne fictive. Texte
 * centré au téléphone, paragraphes de 25 mots au plus (#R67).
 */
export function About() {
  const { about, methods } = siteConfig
  const [titleTop, titleBottom] = about.title.split('\n')

  return (
    <section id="a-propos" className="relative bg-sand-50 py-12 lg:py-28" aria-labelledby="about-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="text-center lg:order-2 lg:col-span-7 lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-500">{about.eyebrow}</p>
            <h2 id="about-title" className="mt-4 text-[clamp(1.8rem,4vw,3.25rem)] leading-[1.1]">
              {titleTop}
              <br />
              <span className="text-gradient-ink italic">{titleBottom}</span>
            </h2>

            <AnimatedSection delay={0.1} className="mt-6 space-y-4 leading-relaxed text-sand-600 lg:mt-8 lg:text-lg">
              {about.body.flatMap((p) => splitParagraphs(p, 25)).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </AnimatedSection>

            <AnimatedSection delay={0.18} className="mt-8">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-sand-500">
                Ce avec quoi nous cherchons
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-left text-sm sm:gap-x-8 lg:text-base">
                {methods.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 border-t border-sand-200 pt-2.5 text-sand-700">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-accent-500" />
                    {m}
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection delay={0.24} className="mt-8 flex items-center gap-4 rounded-lg bg-ink-950 p-5 text-left">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/25">
                <ServiceIcon icon="check" className="h-5 w-5" />
              </span>
              <p className="font-medium text-sand-50">{about.highlight}</p>
            </AnimatedSection>
          </div>

          <AnimatedSection className="lg:order-1 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-sand-200 shadow-card lg:aspect-[4/5]">
              <Image
                src="/bloc1/renovation-tableau-electrique-ordi.webp"
                alt="Tableau électrique repris, chaque circuit repéré et protégé"
                fill
                sizes="(min-width: 1024px) 460px, 92vw"
                className="object-cover"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
