import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getRelatedArticles, getService, getServices, getZones } from '@/lib/content'
import { buildMetadata, jsonLdScript, serviceJsonLd } from '@/lib/seo'
import { BLOC1_SERVICES, photoBloc1 } from '@/lib/bloc1'
import { splitParagraphs } from '@/lib/text'
import { HeroDePage } from '@/components/sections/HeroPage'
import { CartesPrestations } from '@/components/sections/CartesPrestations'
import { FormulaireFin } from '@/components/sections/FormulaireFin'
import { Bandeau } from '@/components/ui/Bandeau'
import { Faq } from '@/components/ui/Faq'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { ServiceQuickFacts } from '@/components/ui/ServiceQuickFacts'
import { ServiceBlock } from '@/components/ui/ServiceBlock'
import { LiensCommunes } from '@/components/ui/LiensCommunes'

// 100 % SSG : une page statique par prestation.
export const dynamicParams = false

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug)
  if (!s) return {}
  return buildMetadata({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    ogImage: s.image,
  })
}

/** Fonds alternés sous le bloc 1 : jamais deux bandeaux voisins de la même couleur. */
const FONDS = ['bg-white', 'bg-sand-50'] as const

/**
 * Page de prestation (chantier « bloc 1 partout », 03/12/2026) : bloc 1 photo de la
 * prestation entière + formulaire, réponse courte, blocs du texte MOT POUR MOT en
 * bandeaux alternés (photo à côté du texte sur ordinateur), prestations liées en
 * cartes fixes, communes, une seule FAQ, le formulaire de fin.
 */
export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug)
  const bloc1 = BLOC1_SERVICES[params.slug]
  if (!service || !bloc1) notFound()

  const related = getServices().filter((s) => service.relatedServices.includes(s.slug))
  const articles = getRelatedArticles(service.slug)
  const zones = getZones().slice(0, 6)
  // Le bandeau de la réponse courte est en sand-50 : les blocs repartent en blanc.
  const fondApresBlocs = FONDS[service.blocks.length % 2]
  const fondCommunes = FONDS[(service.blocks.length + 1) % 2]
  let photos = 0

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(serviceJsonLd(service)) }} />

      <HeroDePage
        page={{
          fil: [
            { name: 'Accueil', path: '/' },
            { name: 'Prestations', path: '/#prestations' },
            { name: service.navTitle, path: `/services/${service.slug}` },
          ],
          titre: bloc1.titre,
          phrase: bloc1.phrase,
          photo: photoBloc1(service.slug, bloc1.alt),
        }}
      />

      <Bandeau fond="bg-sand-50">
        <AnimatedSection className="text-center lg:text-left">
          {splitParagraphs(service.intro).map((t) => (
            <p key={t.slice(0, 40)} className="!mt-0 text-lg text-ink-900 [&+p]:!mt-4">
              {t}
            </p>
          ))}
        </AnimatedSection>
        <ServiceQuickFacts bullets={service.bullets} />
      </Bandeau>

      {service.blocks.map((b, i) => {
        const fond = FONDS[i % 2]
        if (!b.image) {
          return (
            <Bandeau key={b.heading} fond={fond}>
              <ServiceBlock block={b} />
            </Bandeau>
          )
        }
        const cote = photos++ % 2 === 0 ? 'droite' : 'gauche'
        return (
          <Bandeau key={b.heading} fond={fond} large>
            <ServiceBlock block={b} cote={cote} />
          </Bandeau>
        )
      })}

      <CartesPrestations id="prestations-liees" titre="Prestations liées" services={related} fond={fondApresBlocs} />

      <Bandeau fond={fondCommunes}>
        <AnimatedSection>
          <h2 className="!mt-0 text-center !text-2xl lg:!text-3xl">Cette prestation, près de chez vous</h2>
          <LiensCommunes
            liens={zones.map((z) => ({ name: z.name, href: `/zones/${z.slug}` }))}
            tout={{ name: 'Toutes les communes', href: '/zones' }}
          />
        </AnimatedSection>
        {articles.length > 0 && (
          <AnimatedSection className="mt-10 text-center lg:text-left">
            <h2 className="!mt-0 text-center !text-2xl lg:!text-3xl">À lire aussi</h2>
            <ul className="mt-5 space-y-3">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/conseils/${a.slug}`}
                    className="font-medium text-brand-600 underline underline-offset-2 hover:text-brand-500"
                  >
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        )}
      </Bandeau>

      <Faq items={service.faq} eyebrow={service.navTitle} serre fond={FONDS[service.blocks.length % 2]} />

      <FormulaireFin
        titre={`${service.navTitle} : décrivez la situation`}
        sousTitre="Trois questions sur votre situation, puis nous vous rappelons avec un tarif et un créneau."
      />
    </>
  )
}
