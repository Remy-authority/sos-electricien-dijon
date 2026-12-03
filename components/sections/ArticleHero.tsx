import { Clock } from 'lucide-react'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { NetteteApresChargement } from '@/components/ui/NetteteApresChargement'
import { PhotoBloc1, type HeroPage } from '@/components/sections/HeroPage'

/**
 * Haut d'article au format #R89 (Rémy 02/12/2026) : la photo de la prestation en plein
 * cadre (portrait au téléphone), le fil d'Ariane, la catégorie, le titre, la description,
 * la date et le temps de lecture. Aucun formulaire ici : il arrive au milieu de l'article.
 */
export function ArticleHero({
  fil,
  categorie,
  titre,
  description,
  date,
  dateLisible,
  minutes,
  photo,
}: {
  fil: { name: string; path: string }[]
  categorie: string
  titre: string
  description: string
  date: string
  dateLisible: string
  minutes: number
  photo: HeroPage['photo']
}) {
  return (
    <section
      data-bloc1
      className="noise-overlay relative isolate flex min-h-[max(78svh,520px)] items-center overflow-hidden bg-ink-950 lg:min-h-[max(70svh,560px)]"
    >
      <NetteteApresChargement />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <PhotoBloc1 photo={photo} />
        <div className="absolute inset-0 bg-ink-950/55 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink-950/70 lg:via-ink-950/45 lg:to-ink-950/10" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-12 pt-[96px] text-center lg:px-10 lg:pb-16 lg:pt-[128px] lg:text-left">
        <div className="max-w-3xl lg:max-w-[46rem]">
          {/* Au téléphone, le titre long de l'article ne se répète pas dans le fil (il est juste dessous). */}
          <div className="flex justify-center lg:justify-start [&_li:last-child]:hidden md:[&_li:last-child]:flex [&_ol]:justify-center lg:[&_ol]:justify-start">
            <Breadcrumbs items={fil} tone="sombre" />
          </div>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent-400">{categorie}</p>
          <h1 className="mt-3 text-[1.9rem] leading-[1.12] text-sand-50 [text-wrap:balance] md:text-5xl">{titre}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-sand-200 [text-wrap:balance] md:text-lg lg:mx-0">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-sand-300 lg:justify-start">
            <time dateTime={date}>{dateLisible}</time>
            <span className="h-1 w-1 rounded-full bg-sand-500" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" />
              {minutes} min de lecture
            </span>
          </div>
        </div>
      </div>

      {/* Rail conducteur : la signature du site, en bas du bloc 1. */}
      <div aria-hidden="true" className="wire-rail absolute inset-x-0 bottom-0">
        <span className="absolute inset-y-0 left-0 w-24 animate-current-run bg-gradient-to-r from-transparent via-accent-400 to-transparent" />
      </div>
    </section>
  )
}
