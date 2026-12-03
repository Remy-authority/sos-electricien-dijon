import Image from 'next/image'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { extractNumberedSteps, splitParagraphs } from '@/lib/text'
import type { ContentBlock } from '@/lib/content'

/**
 * Bloc de contenu d'une page service ou zone.
 *
 * Si le corps contient une liste numérotée rédigée en prose (« 1. … 2. … »), elle
 * est rendue en checklist visuelle plutôt qu'en pavé : le texte SEO reste identique,
 * seule sa mise en forme change. Les paragraphes de plus de 45 mots sont coupés
 * entre deux phrases, sans changer un mot.
 *
 * `cote` : texte et photo côte à côte sur ordinateur (photo à gauche ou à droite),
 * empilés au téléphone. Sans photo, le titre est centré sur ordinateur.
 */
export function ServiceBlock({
  block,
  eager = false,
  cote,
}: {
  block: ContentBlock
  eager?: boolean
  cote?: 'gauche' | 'droite'
}) {
  const steps = extractNumberedSteps(block.body)
  const aCote = Boolean(block.image && cote)

  const texte = (
    <div className="text-center lg:text-left">
      <h2 className={`!mt-0 ${block.image ? '' : 'lg:text-center'}`}>{block.heading}</h2>

      {steps ? (
        <>
          {steps.lead && splitParagraphs(steps.lead).map((t) => <p key={t.slice(0, 40)}>{t}</p>)}
          <ol className="mt-6 space-y-3 text-left">
            {steps.steps.map((s, i) => (
              <li key={s.slice(0, 32)} className="flex gap-4 rounded-lg border border-sand-200 bg-white p-5 shadow-card">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-500 font-display text-sm font-medium text-white">
                  {i + 1}
                </span>
                <div className="space-y-2 leading-relaxed text-sand-700">
                  {splitParagraphs(s).map((t) => (
                    <p key={t.slice(0, 40)} className="!mt-0">{t}</p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </>
      ) : (
        splitParagraphs(block.body).map((t) => <p key={t.slice(0, 40)}>{t}</p>)
      )}
    </div>
  )

  const photo = block.image && (
    <figure className={aCote ? `mt-8 lg:mt-0 ${cote === 'gauche' ? 'lg:order-first' : ''}` : 'mt-8'}>
      <div
        className={`relative w-full overflow-hidden rounded-lg border border-sand-200 shadow-card ${aCote ? 'aspect-[4/3]' : 'aspect-[3/2]'}`}
      >
        <Image
          src={block.image}
          alt={block.imageAlt || block.heading}
          fill
          sizes={aCote ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 768px) 768px, 100vw'}
          className="object-cover"
          loading={eager ? 'eager' : 'lazy'}
        />
      </div>
      {block.imageCaption && (
        <figcaption className="mt-3 text-center text-sm text-sand-500 lg:text-left">{block.imageCaption}</figcaption>
      )}
    </figure>
  )

  return (
    <AnimatedSection
      as="section"
      className={`scroll-mt-28 ${aCote ? 'lg:grid lg:grid-cols-2 lg:items-start lg:gap-14' : ''}`}
    >
      {texte}
      {photo}
    </AnimatedSection>
  )
}

export default ServiceBlock
