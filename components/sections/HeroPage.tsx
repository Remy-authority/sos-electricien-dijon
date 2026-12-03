import { getImageProps } from 'next/image'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { LeadForm } from '@/components/ui/LeadForm'
import { NetteteApresChargement } from '@/components/ui/NetteteApresChargement'

/**
 * Variante « page » du même bloc 1, pour les pages de zone et de prestation : la photo
 * de la prestation en plein cadre, le fil d'Ariane, un H1 sur deux lignes, une phrase
 * propre à la page et le formulaire de demande (aucun bouton). Rien ne s'efface au
 * défilement : le formulaire reste toujours lisible.
 */
export interface HeroPage {
  /** Fil d'Ariane ; absent sur l'accueil. */
  fil?: { name: string; path: string }[]
  /** Le H1, déjà coupé en deux lignes. */
  titre: [string, string]
  /** Une phrase propre à la page, deux lignes au plus. */
  phrase: string
  /** `telephone` : portrait 2:3 (~1800x2700) ; `ordi` : paysage (~3200 px de large). */
  photo: { ordi: string; telephone: string; alt: string }
}


/** Version légère d'abord, puis version nette une fois la page chargée. */
const TAILLES = {
  ordi: { legere: '70vw', nette: '112vw' },
  telephone: { legere: '90vw', nette: '145vw' },
}

export function PhotoBloc1({ photo }: { photo: HeroPage['photo'] }) {
  const commun = { alt: photo.alt, fill: true, priority: true, quality: 75 }
  const ordi = getImageProps({ ...commun, src: photo.ordi, sizes: TAILLES.ordi.legere }).props
  const { srcSet, sizes, ...img } = getImageProps({
    ...commun,
    src: photo.telephone,
    sizes: TAILLES.telephone.legere,
  }).props
  return (
    <picture>
      <source
        media="(min-width: 1024px)"
        srcSet={ordi.srcSet}
        sizes={ordi.sizes}
        data-tailles-nettes={TAILLES.ordi.nette}
      />
      <img
        {...img}
        srcSet={srcSet}
        sizes={sizes}
        data-tailles-nettes={TAILLES.telephone.nette}
        className="object-cover object-center"
      />
    </picture>
  )
}

/** Taille du H1 calée sur sa ligne la plus longue : deux lignes, jamais trois. */
function tailleTitre(titre: [string, string]) {
  const plusLongue = Math.max(titre[0].length, titre[1].length)
  return `min(${(100 / (plusLongue * 0.58)).toFixed(2)}cqi, 3.75rem)`
}

/** Taille de la phrase : deux lignes au plus, de 320 px à l'ordinateur. */
function taillePhrase(phrase: string) {
  return `min(${(100 / (phrase.length * 0.28)).toFixed(2)}cqi, 1.2rem)`
}

export function HeroDePage({ page }: { page: HeroPage }) {
  return (
    <section
      data-bloc1
      className="noise-overlay relative isolate overflow-hidden bg-ink-950 lg:flex lg:min-h-[max(100svh,680px)] lg:items-center"
    >
      <NetteteApresChargement />
      <div className="absolute inset-x-0 top-0 -z-10 h-[100svh] min-h-[560px] lg:inset-0 lg:h-auto lg:min-h-0">
        <PhotoBloc1 photo={page.photo} />
        <div aria-hidden="true" className="absolute inset-0 bg-ink-950/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink-950/70 lg:via-ink-950/60 lg:to-ink-950/10" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950 to-transparent lg:h-1/4" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-10 lg:pb-20 lg:pt-[116px]">
        <div className="flex min-h-[max(58svh,400px)] flex-col justify-center pb-8 pt-[84px] text-center [container-type:inline-size] lg:col-span-6 lg:min-h-0 lg:p-0 lg:text-left">
          {page.fil && (
            <div className="mb-5 flex justify-center lg:justify-start [&_ol]:justify-center lg:[&_ol]:justify-start">
              <Breadcrumbs items={page.fil} tone="sombre" />
            </div>
          )}
          <h1
            className="leading-[1.08] text-sand-50 [filter:drop-shadow(0_2px_14px_rgb(0_0_0/0.5))]"
            style={{ fontSize: tailleTitre(page.titre) }}
          >
            <span className="block whitespace-nowrap">{page.titre[0]}</span>
            <span className="text-gradient-accent block whitespace-nowrap">{page.titre[1]}</span>
          </h1>
          <p
            className="mx-auto mt-4 max-w-xl leading-relaxed text-sand-200 [text-shadow:0_1px_12px_rgb(0_0_0/0.5)] [text-wrap:balance] lg:mx-0"
            style={{ fontSize: taillePhrase(page.phrase) }}
          >
            {page.phrase}
          </p>
        </div>

        <div className="lg:col-span-6">
          <LeadForm idPrefix="haut-" />
        </div>
      </div>

      {/* Rail conducteur : la signature du site, en bas du bloc 1. */}
      <div aria-hidden="true" className="wire-rail absolute inset-x-0 bottom-0">
        <span className="absolute inset-y-0 left-0 w-24 animate-current-run bg-gradient-to-r from-transparent via-accent-400 to-transparent" />
      </div>
    </section>
  )
}
