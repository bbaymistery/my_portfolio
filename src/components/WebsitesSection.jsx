import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function WebsitesSection({ websites }) {
  return (
    <section
      id="websites"
      aria-label="Websites I worked on"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
    >
      {/* Sticky Header for Mobile */}
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-zinc-950/75 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:static lg:mx-0 lg:w-full lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="text-xs font-bold uppercase tracking-widest text-amber-400">
          Websites I worked on
        </h2>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {websites.map((site) => (
          <li key={site.url}>
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link glass-card block h-full p-5 transition-all border border-zinc-800 hover:border-amber-500/40"
            >
              <h3 className="flex items-start justify-between gap-2 text-sm font-bold leading-snug text-zinc-100 transition-colors group-hover/link:text-amber-400">
                <span className="min-w-0 break-words">{site.name}</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {site.description}
              </p>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
