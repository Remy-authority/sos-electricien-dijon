'use client'

import { useEffect } from 'react'

/**
 * Photo du bloc 1 en deux temps : la page charge d'abord une version légère (rapide
 * à afficher), puis, une fois tout chargé, on élargit l'attribut `sizes` de la photo
 * pour que le navigateur aille chercher la version nette (densité 3 au téléphone).
 * Cible : tout élément `img` ou `source` qui porte `data-tailles-nettes`.
 */
export function NetteteApresChargement() {
  useEffect(() => {
    const elargir = () => {
      document
        .querySelectorAll<HTMLImageElement | HTMLSourceElement>('[data-tailles-nettes]')
        .forEach((el) => {
          const nettes = el.dataset.taillesNettes
          if (nettes && el.sizes !== nettes) el.sizes = nettes
        })
    }
    if (document.readyState === 'complete') {
      elargir()
      return
    }
    window.addEventListener('load', elargir, { once: true })
    return () => window.removeEventListener('load', elargir)
  }, [])
  return null
}
