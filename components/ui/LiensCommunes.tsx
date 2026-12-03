import Link from 'next/link'

/** Liens vers des communes, en étiquettes aux angles presque droits (jamais de pilule). */
export function LiensCommunes({
  liens,
  tout,
}: {
  liens: { name: string; href?: string }[]
  tout?: { name: string; href: string }
}) {
  return (
    <ul className="mt-5 flex flex-wrap justify-center gap-2">
      {liens.map((l) => (
        <li key={l.name}>
          {l.href ? (
            <Link
              href={l.href}
              className="inline-flex rounded-md border border-sand-300 bg-white px-4 py-2 text-sm text-sand-700 transition-colors hover:border-brand-500 hover:text-brand-700"
            >
              {l.name}
            </Link>
          ) : (
            <span className="inline-flex rounded-md border border-sand-200 bg-sand-100 px-4 py-2 text-sm text-sand-600">
              {l.name}
            </span>
          )}
        </li>
      ))}
      {tout && (
        <li>
          <Link
            href={tout.href}
            className="inline-flex rounded-md border border-brand-600 bg-brand-600/5 px-4 py-2 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-600/10"
          >
            {tout.name}
          </Link>
        </li>
      )}
    </ul>
  )
}
