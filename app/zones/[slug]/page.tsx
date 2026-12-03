import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getServices, getZone, getZones } from '@/lib/content'
import { buildMetadata, jsonLdScript, zoneJsonLd } from '@/lib/seo'
import { siteConfig } from '@/config/site.config'
import { BLOC1_ZONES, PHOTO_CORPS_ZONES, photoBloc1 } from '@/lib/bloc1'
import { splitParagraphs } from '@/lib/text'
import { HeroDePage } from '@/components/sections/HeroPage'
import { CartesPrestations } from '@/components/sections/CartesPrestations'
import { FormulaireFin } from '@/components/sections/FormulaireFin'
import { Bandeau } from '@/components/ui/Bandeau'
import { Faq } from '@/components/ui/Faq'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { ServiceBlock } from '@/components/ui/ServiceBlock'
import { LiensCommunes } from '@/components/ui/LiensCommunes'

export const dynamicParams = false

export function generateStaticParams() {
  return getZones().map((z) => ({ slug: z.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const z = getZone(params.slug)
  if (!z) return {}
  return buildMetadata({
    title: z.metaTitle,
    description: z.metaDescription,
    path: `/zones/${z.slug}`,
  })
}

/** Les prestations les plus probables sur une commune résidentielle. */
const PRESTATIONS_ZONE = [
  'urgence-depannage-electricien',
  'panne-de-courant-coupure-electricite',
  'disjoncteur-qui-saute',
  'renovation-tableau-electrique',
]

/**
 * Page de commune (chantier « bloc 1 partout », 03/12/2026) : bloc 1 photo de la
 * prestation + formulaire, cartes de prestations fixes, puis le texte de la zone
 * MOT POUR MOT en bandeaux alternés, une seule FAQ, le formulaire de fin.
 * ⚠️ Photo du bloc 1 et photo du corps DIFFÉRENTES par commune (règle du 27/07/2026).
 */
export default function ZonePage({ params }: { params: { slug: string } }) {
  const zone = getZone(params.slug)
  const bloc1 = BLOC1_ZONES[params.slug]
  const corps = PHOTO_CORPS_ZONES[params.slug]
  if (!zone || !bloc1 || !corps) notFound()

  const zones = getZones()
  const services = getServices()
  const prestations = PRESTATIONS_ZONE.map((s) => services.find((x) => x.slug === s)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s),
  )
  const [b0, b1, ...suite] = zone.blocks

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(zoneJsonLd(zone)) }} />

      <HeroDePage
        page={{
          fil: [
            { name: 'Accueil', path: '/' },
            { name: "Zones d'intervention", path: '/zones' },
            { name: zone.name, path: `/zones/${zone.slug}` },
          ],
          titre: bloc1.titre,
          phrase: bloc1.phrase,
          photo: photoBloc1(zone.slug, bloc1.alt),
        }}
      />

      <CartesPrestations id="prestations-zone" titre={`Nos prestations à ${zone.name}`} services={prestations} />

      <Bandeau fond="bg-sand-50">
        <AnimatedSection className="text-center lg:text-left">
          {splitParagraphs(zone.intro).map((t) => (
            <p key={t.slice(0, 40)} className="!mt-0 text-lg text-ink-900 [&+p]:!mt-4">
              {t}
            </p>
          ))}
        </AnimatedSection>
        {b0 && (
          <div className="mt-10">
            <ServiceBlock block={b0} />
          </div>
        )}
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-sand-200 bg-sand-200 text-center sm:grid-cols-4 lg:text-left">
          {[
            { k: 'Commune', v: zone.name },
            { k: 'Code postal', v: zone.postalCode },
            { k: 'Département', v: `${siteConfig.departmentName} (${siteConfig.department})` },
            { k: 'Ligne urgence', v: siteConfig.availability },
          ].map((item) => (
            <div key={item.k} className="bg-white px-5 py-4">
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-sand-500">{item.k}</dt>
              <dd className="mt-1.5 font-medium text-ink-950">{item.v}</dd>
            </div>
          ))}
        </dl>
      </Bandeau>

      {b1 && (
        <Bandeau fond="bg-white" large>
          <ServiceBlock block={{ ...b1, image: corps.src, imageAlt: corps.alt }} cote="droite" />
        </Bandeau>
      )}

      {(suite.length > 0 || zone.neighbours.length > 0) && (
        <Bandeau fond="bg-sand-50">
          {suite.map((b, i) => (
            <div key={b.heading} className={i ? 'mt-10' : ''}>
              <ServiceBlock block={b} />
            </div>
          ))}
          {zone.neighbours.length > 0 && (
            <AnimatedSection className={suite.length ? 'mt-10' : ''}>
              <h2 className="!mt-0 text-center !text-2xl lg:!text-3xl">Communes limitrophes desservies</h2>
              <LiensCommunes
                liens={zone.neighbours.map((n) => {
                  const match = zones.find((z) => z.name === n)
                  return { name: n, href: match ? `/zones/${match.slug}` : undefined }
                })}
              />
            </AnimatedSection>
          )}
        </Bandeau>
      )}

      {/* Le dernier bandeau est en sand-50 (ou blanc sans suite ni voisines) : la FAQ prend l'autre fond. */}
      <Faq
        items={zone.faq}
        eyebrow={zone.name}
        serre
        fond={suite.length > 0 || zone.neighbours.length > 0 ? 'bg-white' : 'bg-sand-50'}
      />

      <FormulaireFin
        titre={`Une panne à ${zone.name} ?`}
        sousTitre="Trois questions sur votre situation, puis nous vous rappelons avec un tarif et un créneau."
      />
    </>
  )
}
