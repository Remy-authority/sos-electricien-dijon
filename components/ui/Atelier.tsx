import { siteConfig } from '@/config/site.config'

/**
 * Atelier de l'entreprise (Rémy, 22/11/2026). Tout lit `siteConfig.atelier` : vide = rien.
 * Affiché sur la page contact et dans le pied de page, jamais au bloc 1 ni dans le JSON-LD.
 * La note Google ne sort que si elle passe les seuils (4,5 et 15 avis), contrôlés ICI,
 * pour qu'une saisie sous le seuil ne s'affiche jamais. Jamais de lien, de date ni de nom.
 */
export const atelier = siteConfig.atelier

export const NOTE_MIN = 4.5
export const AVIS_MIN = 15

/** « 4,8/5 sur Google · 20 avis », ou null si la note ne doit pas s'afficher. */
export function texteNote(): string | null {
  const a = atelier
  if (!a || a.note === null || a.avis === null) return null
  if (a.note < NOTE_MIN || a.avis < AVIS_MIN) return null
  return `${a.note.toFixed(1).replace('.', ',')}/5 sur Google · ${a.avis} avis`
}

/** « rue des Vignes, Fontaine-lès-Dijon » */
export function texteAdresse(): string | null {
  return atelier ? `${atelier.rue}, ${atelier.ville}` : null
}

/** Repère dessiné : une épingle dont le cœur est un petit éclair (le métier). */
export function RepereAtelier({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 20" className={className} aria-hidden="true" focusable="false">
      <path
        d="M8 19.2c-.3 0-.6-.2-.8-.4C4.6 15.6 1.5 11.6 1.5 7.9a6.5 6.5 0 0 1 13 0c0 3.7-3.1 7.7-5.7 10.9-.2.2-.5.4-.8.4Z"
        fill="currentColor"
      />
      <path d="M8.9 3.4 5.6 8.6h2.2l-.8 3.9 3.4-5.3H8.2l.7-3.8Z" fill="#fff" />
    </svg>
  )
}
