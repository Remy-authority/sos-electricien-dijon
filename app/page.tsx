import type { Metadata } from 'next'
import { siteConfig } from '@/config/site.config'
import { getServices } from '@/lib/content'
import { buildMetadata } from '@/lib/seo'
import { photoBloc1 } from '@/lib/bloc1'
import { HeroDePage } from '@/components/sections/HeroPage'
import { Symptoms } from '@/components/sections/Symptoms'
import { About } from '@/components/sections/About'
import { Services } from '@/components/sections/Services'
import { Process } from '@/components/sections/Process'
import { Stats } from '@/components/sections/Stats'
import { WhyUs } from '@/components/sections/WhyUs'
import { Gallery } from '@/components/sections/Gallery'
import { CarteDijon } from '@/components/sections/CarteDijon'
import { FormulaireFin } from '@/components/sections/FormulaireFin'
import { Faq } from '@/components/ui/Faq'

const TITLE = `Électricien à ${siteConfig.city}, dépannage et urgence 7j/7`
const DESC = `Électricien à ${siteConfig.city} et dans la métropole : dépannage, coupure de courant, disjoncteur qui saute, tableau, mise aux normes. Prix annoncé avant intervention.`

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESC, path: '/' })

/**
 * Accueil (refait le 03/12/2026, Rémy : « version mobile, c'est cata ») : bloc 1 photo de
 * la prestation + formulaire, prestations en cartes fixes, déroulé juste après, blocs
 * sombres et clairs en alternance, carte des 40 km (#R60), formulaire à la fin (#R71).
 */
export default function HomePage() {
  const services = getServices()

  return (
    <>
      <HeroDePage
        page={{
          titre: ['Électricien à Dijon,', 'dépannage 7j/7'],
          phrase: 'Coupure de courant : la cause trouvée, puis le courant rétabli.',
          photo: photoBloc1('urgence-depannage-electricien', "Électricien en intervention d'urgence sur un tableau électrique à Dijon"),
        }}
      />
      <Symptoms />
      <Services services={services} />
      <Process />
      <About />
      <Stats />
      {siteConfig.features.gallery && <Gallery />}
      <WhyUs />
      <CarteDijon />
      <Faq
        items={siteConfig.homeFaq as unknown as { q: string; a: string }[]}
        serre
        fond="bg-sand-50"
        mots={25}
        subtitle="Prix, urgence, disjoncteur qui saute, mise aux normes : ce qu'on nous demande le plus souvent."
      />
      <FormulaireFin
        titre="SOS Électricien Dijon : décrivez la panne"
        sousTitre="Trois questions sur votre situation, puis nous vous rappelons avec un tarif et un créneau."
      />
    </>
  )
}
