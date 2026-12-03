import { LeadForm } from '@/components/ui/LeadForm'

/**
 * Encart de demande au milieu d'un article au format #R89 : côte à côte sur ordinateur,
 * empilé au téléphone. Le formulaire est le même que partout (champs intouchables, #R84).
 */
export function FormulaireArticle() {
  return (
    <aside
      id="demande-article"
      aria-label="Demande d'intervention"
      className="my-12 scroll-mt-24 rounded-lg border border-sand-200 bg-white p-5 text-center shadow-card sm:p-7 lg:-mx-24 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-center lg:gap-8 lg:p-8 lg:text-left"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-600">Votre projet</p>
        <p className="mt-3 font-display text-2xl leading-snug text-ink-950">Un souci électrique à régler ?</p>
        <p className="mt-3 text-ink-700">
          Décrivez la situation en quelques clics : nous vous rappelons avec un prix annoncé avant de venir.
        </p>
      </div>
      <div className="mt-6 text-left lg:mt-0">
        <LeadForm idPrefix="article-" />
      </div>
    </aside>
  )
}
