import { SectionHeader } from '@/components/ui/SectionHeader'
import { LeadForm } from '@/components/ui/LeadForm'

/**
 * Formulaire de fin de page (zones et prestations) : le même formulaire que le
 * bloc 1, identifiants préfixés `fin-` pour qu'aucun `id` ne soit en double.
 * Deux formulaires par page au plus, jamais un troisième.
 */
export function FormulaireFin({ titre, sousTitre }: { titre: string; sousTitre: string }) {
  return (
    <section id="devis" className="bg-sand-100 py-6 lg:py-24" aria-labelledby="devis-title">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <SectionHeader id="devis-title" eyebrow="Décrire ma situation" title={titre} subtitle={sousTitre} />
        <div className="mt-8 lg:mt-12">
          <LeadForm idPrefix="fin-" />
        </div>
      </div>
    </section>
  )
}
