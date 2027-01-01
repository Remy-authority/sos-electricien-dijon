/**
 * verifier-brouillon.mjs — refuse un brouillon qui ne respecte pas les règles du blog
 * (Articles à 7 par semaine, Rémy 02/11/2026).
 *
 * Règles : title servi (seoTitle, sinon title) de 30 à 60 caractères, description de 120 à 160,
 * FAQ de 3 questions au moins, aucun tiret long, jamais « met en relation », aucune image créée
 * d'avance (ni dans public/conseils/, ni dans le texte) : elles naissent le jour de la publication
 * (Docteur et Rémy, 31/12/2026).
 *
 * Utilisé par publish-next-draft.mjs avant chaque publication, et en ligne de commande :
 *   node scripts/verifier-brouillon.mjs content/drafts/*.mdx
 * CODE 0 + « OK : N brouillon(s) conformes » si tout passe, CODE 1 sinon.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

const DOSSIER_IMAGES = path.join(process.cwd(), 'public', 'conseils')

/** Images de l'article déjà présentes : « <slug>.jpg », « <slug>-1.webp »… */
function imagesDejaLa(slug, dossier) {
  if (!slug || !fs.existsSync(dossier)) return []
  const nom = slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const motif = new RegExp(`^${nom}(-\\d+)?\\.(jpe?g|png|webp|avif)$`, 'i')
  return fs.readdirSync(dossier).filter((f) => motif.test(f))
}

/** Renvoie la liste des défauts du brouillon (vide = conforme). */
export function verifierBrouillon(raw, dossierImages = DOSSIER_IMAGES) {
  const defauts = []
  let data, corps
  try {
    const lu = matter(raw)
    data = lu.data
    corps = lu.content
  } catch (e) {
    return [`frontmatter illisible (${e.message})`]
  }
  const servi = String(data.seoTitle || data.title || '').trim()
  if (servi.length < 30 || servi.length > 60) defauts.push(`title servi de ${servi.length} caractères (30 à 60) : « ${servi} »`)
  const desc = String(data.description || '').trim()
  if (desc.length < 120 || desc.length > 160) defauts.push(`description de ${desc.length} caractères (120 à 160)`)
  const faq = Array.isArray(data.faq) ? data.faq.filter((f) => f && f.q && f.a) : []
  if (faq.length < 3) defauts.push(`FAQ de ${faq.length} question(s) (3 au moins)`)
  if (raw.includes('—')) defauts.push('tiret long « — » présent')
  if (/met(tons|tent)? en relation/i.test(raw)) defauts.push('« met en relation » présent')
  const images = imagesDejaLa(String(data.slug || '').trim(), dossierImages)
  if (images.length) defauts.push(`image déjà présente : ${images.join(', ')}`)
  if (/!\[[^\]]*\]\(|<(img|Image)\b/.test(corps)) defauts.push('image déjà posée dans le texte')
  return defauts
}

// Ligne de commande.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const fichiers = process.argv.slice(2).filter((f) => f.endsWith('.mdx'))
  let ko = 0
  for (const f of fichiers) {
    const defauts = verifierBrouillon(fs.readFileSync(f, 'utf8'))
    if (defauts.length) {
      ko++
      console.log(`REFUSÉ ${path.basename(f)} : ${defauts.join(' ; ')}`)
    }
  }
  if (ko) {
    console.log(`ECHEC : ${ko} brouillon(s) sur ${fichiers.length} hors règles`)
    process.exit(1)
  }
  console.log(`OK : ${fichiers.length} brouillon(s) conformes`)
}
