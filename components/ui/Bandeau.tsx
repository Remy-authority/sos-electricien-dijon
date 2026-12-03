import type { ReactNode } from 'react'

/**
 * Bandeau de contenu des pages zone et prestation : fonds alternés, 48 px entre
 * deux blocs au téléphone (24 + 24), plus d'air sur ordinateur. `large` pour les
 * blocs texte | photo côte à côte.
 */
export function Bandeau({
  fond,
  large = false,
  children,
}: {
  fond: 'bg-sand-50' | 'bg-white' | 'bg-sand-100'
  large?: boolean
  children: ReactNode
}) {
  return (
    <div className={`${fond} py-6 lg:py-16`}>
      <div className={`prose-content mx-auto px-6 lg:px-10 ${large ? 'max-w-6xl' : 'max-w-3xl'}`}>{children}</div>
    </div>
  )
}
