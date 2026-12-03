'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { EASE } from '@/lib/motion'
import { splitParagraphs } from '@/lib/text'
import type { FaqItem } from '@/lib/content'

/** `decoupe` : pages de zone et de prestation seulement ; ailleurs (articles, accueil), balisage d'origine. */
export function FaqAccordion({
  items,
  decoupe = false,
  mots = 45,
}: {
  items: FaqItem[]
  decoupe?: boolean
  /** Avec `decoupe` : mots par paragraphe au plus (accueil : 25, #R67). */
  mots?: number
}) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <AnimatedSection className="mt-8 space-y-3 lg:mt-14">
      {items.map((item, idx) => {
        const isOpen = open === idx
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-card border transition-all duration-300 ${
              isOpen
                ? 'border-accent-300 bg-white shadow-card'
                : 'border-sand-200 bg-white/70 hover:border-sand-300'
            }`}
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left lg:px-8 lg:py-6"
              >
                <span
                  className={`font-display text-base font-medium leading-snug sm:text-lg transition-colors lg:text-xl ${
                    isOpen ? 'text-ink-950' : 'text-ink-900'
                  }`}
                >
                  {item.q}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isOpen ? 'rotate-180 bg-accent-500 text-white' : 'bg-brand-600/10 text-brand-700'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus size={16} strokeWidth={2.5} /> : <Plus size={16} strokeWidth={2.5} />}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  {decoupe ? (
                    <div className="space-y-3 px-5 pb-5 leading-relaxed text-sand-600 lg:px-8 lg:pb-8">
                      {/* Réponse de plus de 45 mots : coupée entre deux phrases, aucun mot changé. */}
                      {splitParagraphs(item.a, mots).map((t, j) => (
                        <p key={j}>{t}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="px-6 pb-6 leading-relaxed text-sand-600 lg:px-8 lg:pb-8">{item.a}</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </AnimatedSection>
  )
}
