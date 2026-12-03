import Link from 'next/link'
import Apparition from '@/components/ui/Apparition'
import CarteAgrandir from '@/components/ui/CarteAgrandir'
import { CARTE, DIJON, NOMS, PAGES } from './carte-dijon-data'

/**
 * Carte du secteur servi (#R60, modèle toiture-beauvais.fr, 03/12/2026) : toutes les
 * communes à 40 km de Dijon ou moins en vert, aucune zone grise dans le cercle.
 * Contours officiels (geo.api.gouv.fr) dans deux images statiques
 * (scripts/carte-dijon.py) ; par-dessus, en code : le rayon de 40 km, les noms (en
 * gras les communes qui ont leur page, cliquables) et le repère de Dijon. Le vert
 * s'étend depuis Dijon à l'apparition.
 */
export function CarteDijon() {
  const liste = [...PAGES].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
  const { w, h, cx, cy, rayon, cadre } = CARTE
  const a = -Math.PI / 4
  const trait = 'rgb(var(--c-brand-700))'

  return (
    <Apparition as="section" id="zone" className="carte-secteur bg-white py-12 lg:py-28" aria-labelledby="carte-titre">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-500">Où nous intervenons</p>
          <h2 id="carte-titre" className="mx-auto mt-4 max-w-2xl text-[clamp(1.8rem,4vw,3.25rem)] leading-[1.1] [text-wrap:balance]">
            Toutes les communes à {CARTE.km}&nbsp;km{' '}
            <span className="text-gradient-ink italic">autour de Dijon</span>
          </h2>
        </div>

        <div className="mx-auto mt-8 grid max-w-6xl items-start gap-8 lg:mt-14 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
          <figure className="m-0">
            <CarteAgrandir cx={cx / w} cy={cy / h}>
              <div
                className="relative aspect-square"
                style={{ ['--cx' as string]: `${(cx / w) * 100}%`, ['--cy' as string]: `${(cy / h) * 100}%` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/carte/secteur-gris.svg" alt="" width={w} height={h} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/carte/secteur-vert.svg" alt="" width={w} height={h} loading="lazy" decoding="async" className="carte-vert absolute inset-0 h-full w-full" />
                <svg viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full" role="img" aria-labelledby="carte-legende">
                  <title id="carte-legende">
                    Carte de Dijon et des {CARTE.servies} communes où nous intervenons, en vert, dans un rayon de {CARTE.km} km
                  </title>
                  {PAGES.map((p) => (
                    <Link key={p.slug} href={`/zones/${p.slug}`} aria-label={`Électricien à ${p.nom}`} className="group">
                      <path
                        d={p.d}
                        className="fill-transparent transition-[fill] duration-200 group-hover:fill-brand-500/30 group-focus-visible:fill-brand-500/30"
                        stroke="rgb(var(--c-brand-600) / .5)"
                        strokeWidth="1.6"
                      />
                    </Link>
                  ))}
                  <g aria-hidden="true" pointerEvents="none">
                    <circle cx={cx} cy={cy} r={rayon} fill="none" className="carte-rayon" stroke={trait} strokeWidth="2.6" strokeDasharray="11 9" />
                    <circle cx={cx} cy={cy} r={cadre - 1.5} fill="none" stroke="#D9D4CC" strokeWidth="3" />
                    <text
                      x={cx + rayon * Math.cos(a)}
                      y={cy + rayon * Math.sin(a)}
                      className="carte-rayon"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="28"
                      fontWeight="700"
                      fill={trait}
                      stroke="#fff"
                      strokeWidth="8"
                      strokeLinejoin="round"
                      paintOrder="stroke"
                    >
                      {CARTE.km} km
                    </text>
                  </g>
                  <g aria-hidden="true" pointerEvents="none" stroke="rgb(255 255 255 / .9)" strokeLinejoin="round" paintOrder="stroke">
                    {[
                      ...NOMS.map((n) => ({ ...n, gras: false })),
                      ...PAGES.filter((p) => p.etiquette).map((p) => ({ nom: p.nom, etiquette: p.etiquette!, gras: true })),
                    ].map(({ nom, etiquette: e, gras }) => (
                      <text
                        key={nom}
                        x={e.x}
                        y={e.y}
                        fontSize={e.taille}
                        strokeWidth={e.taille * 0.26}
                        fontWeight={gras ? 700 : 500}
                        fill={gras ? '#17101B' : '#3F3A40'}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        {e.lignes.length === 2 ? (
                          <>
                            <tspan x={e.x} dy="-0.56em">{e.lignes[0]}</tspan>
                            <tspan x={e.x} dy="1.12em">{e.lignes[1]}</tspan>
                          </>
                        ) : (
                          e.lignes[0]
                        )}
                      </text>
                    ))}
                    <circle cx={DIJON.x} cy={DIJON.y} r="9" fill="#fff" stroke={trait} strokeWidth="5" />
                    <circle cx={DIJON.x} cy={DIJON.y} r="9" fill="none" stroke={trait} strokeWidth="3" className="carte-onde" />
                    <text x={DIJON.x} y={DIJON.y - 30} fontSize="34" fontWeight="800" strokeWidth="8" fill="#17101B" textAnchor="middle" dominantBaseline="middle">
                      Dijon
                    </text>
                  </g>
                </svg>
              </div>
            </CarteAgrandir>
            <figcaption className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[13px] text-sand-600">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-[2px] border border-brand-600/40 bg-[#C4DFB9]" aria-hidden="true" />
                En vert, les {CARTE.servies} communes de notre secteur
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="font-bold text-ink-950" aria-hidden="true">Aa</span>
                En gras, les communes qui ont leur page
              </span>
            </figcaption>
          </figure>

          <div className="flex flex-col justify-center self-stretch text-center lg:text-left">
            <p className="mx-auto max-w-md leading-relaxed text-sand-600 lg:mx-0 lg:text-lg">
              Nous intervenons dans toutes les communes à moins de {CARTE.km}&nbsp;km de Dijon, de la Côte de Nuits au val de Saône.
            </p>
            <p className="mx-auto mt-3 max-w-md font-semibold text-ink-900 lg:mx-0">Quinze d&apos;entre elles ont leur propre page.</p>
            <ul className="mx-auto mt-5 grid w-full max-w-md grid-cols-2 gap-x-4 gap-y-1 text-left text-[15px] lg:mx-0">
              {liste.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/zones/${c.slug}`}
                    className="group flex items-center gap-2 rounded-[2px] py-1.5 font-medium text-ink-900 hover:text-brand-600"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#9CCB8C] group-hover:bg-brand-500" aria-hidden="true" />
                    {c.nom}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/zones"
              className="mx-auto mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-accent-500 lg:mx-0"
            >
              Voir toutes les zones
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </Apparition>
  )
}
