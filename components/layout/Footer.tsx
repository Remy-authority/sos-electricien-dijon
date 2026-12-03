import Link from 'next/link'
import { ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { siteConfig } from '@/config/site.config'
import { atelier, texteAdresse, RepereAtelier } from '@/components/ui/Atelier'
import { getServices, getZones } from '@/lib/content'

export function Footer() {
  const year = new Date().getFullYear()
  const services = getServices()
  const zones = getZones()
  const lien = 'text-sm text-sand-300 transition-colors hover:text-accent-300'
  const ligne = 'flex items-start justify-center gap-3 lg:justify-start'

  /** Mêmes listes au téléphone (volets) et à l'ordinateur (colonnes). */
  const colonnes = [
    {
      titre: 'Prestations',
      large: 'lg:col-span-3',
      contenu: (
        <ul className="space-y-1 lg:space-y-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className={`block py-1.5 lg:inline lg:py-0 ${lien}`}>
                {s.navTitle}
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      titre: 'Zones',
      large: 'lg:col-span-2',
      contenu: (
        <ul className="space-y-1 lg:space-y-3">
          {zones.map((z) => (
            <li key={z.slug}>
              <Link href={`/zones/${z.slug}`} className={`block py-1.5 lg:inline lg:py-0 ${lien}`}>
                {z.name}
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      titre: 'Contact',
      large: 'lg:col-span-3',
      contenu: (
        <ul className="space-y-4 pt-1.5 text-sm lg:pt-0">
          <li className={ligne}>
            <Phone size={16} className="mt-0.5 shrink-0 text-accent-400" />
            <a href={`tel:${siteConfig.phone}`} className="text-sand-100 hover:text-accent-300">
              {siteConfig.phoneDisplay}
            </a>
          </li>
          <li className={ligne}>
            <Mail size={16} className="mt-0.5 shrink-0 text-accent-400" />
            <a href={`mailto:${siteConfig.email}`} className="break-all text-sand-100 hover:text-accent-300">
              {siteConfig.email}
            </a>
          </li>
          {atelier && (
            <li className={ligne}>
              <RepereAtelier className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              <span className="text-sand-300">
                Notre atelier
                <br />
                {texteAdresse()}
              </span>
            </li>
          )}
          <li className={ligne}>
            <MapPin size={16} className="mt-0.5 shrink-0 text-accent-400" />
            <span className="text-sand-300">
              {siteConfig.city} et un rayon d&apos;environ {siteConfig.serviceArea.radiusKm} km
              <br />
              {siteConfig.departmentName} ({siteConfig.department}), {siteConfig.region}
            </span>
          </li>
          <li className={ligne}>
            <Clock size={16} className="mt-0.5 shrink-0 text-accent-400" />
            <span className="text-sand-300">{siteConfig.availability}</span>
          </li>
        </ul>
      ),
    },
  ]

  return (
    <footer className="relative bg-ink-950 text-sand-100">
      <div className="rule-glow absolute inset-x-0 top-0" aria-hidden="true" />

      {/* Téléphone et tablette (Rémy 03/12/2026) : court, tout centré, listes en volets
          dépliants, aucune description. Ordinateur : les colonnes, alignées en haut. */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex justify-center lg:col-span-4 lg:justify-start">
            <Link href="/" aria-label={`${siteConfig.businessName}, accueil`}>
              <Logo tone="light" />
            </Link>
          </div>

          <div className="space-y-2 lg:hidden">
            {colonnes.map((c) => (
              <details key={c.titre} className="group rounded-sm border border-white/10 bg-white/[0.03]">
                <summary className="relative cursor-pointer list-none px-10 py-3.5 text-center font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent-400 [&::-webkit-details-marker]:hidden">
                  {c.titre}
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="absolute right-4 top-1/2 -translate-y-1/2 transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="px-4 pb-4 text-center">{c.contenu}</div>
              </details>
            ))}
          </div>

          {colonnes.map((c) => (
            <div key={c.titre} className={`hidden lg:block ${c.large}`}>
              <h2 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent-400">
                {c.titre}
              </h2>
              {c.contenu}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-ink-800 pt-6 text-center text-sm text-sand-400 lg:mt-16 lg:flex-row lg:justify-between lg:gap-4 lg:pt-8 lg:text-left">
          <p>
            © {year} {siteConfig.businessName}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 lg:justify-start">
            <Link href="/mentions-legales" className="transition-colors hover:text-accent-300">
              Mentions légales
            </Link>
            <Link href="/politique-confidentialite" className="transition-colors hover:text-accent-300">
              Confidentialité
            </Link>
            <Link href="/politique-cookies" className="transition-colors hover:text-accent-300">
              Cookies
            </Link>
            <Link href="/cgu" className="transition-colors hover:text-accent-300">
              CGU
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
