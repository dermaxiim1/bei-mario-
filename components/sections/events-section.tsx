import Image from "next/image";

import { SectionLabel } from "@/components/ui/section-label";
import { EVENTS } from "@/lib/events";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const ON_REQUEST = "Termin auf Anfrage";

/**
 * Kommende Termine. Im Fokus stehen die Termine mit Plakat, feste Termine ohne
 * Plakat folgen als kurze Zeile darunter.
 *
 * Solange der Reservierungshinweis läuft, steht der Abschnitt direkt darunter
 * (siehe app/page.tsx). Fällt der Hinweis im Browser weg, bevor die Seite neu
 * erzeugt ist, hält der Geschwister-Selektor den Abstand zur Kopfzeile.
 */
export function EventsSection() {
  const featured = EVENTS.filter((event) => event.poster);
  const dated = EVENTS.filter(
    (event) => !event.poster && event.date && event.date !== ON_REQUEST,
  );

  return (
    <section
      id="veranstaltungen"
      className="scroll-mt-20 bg-paper-dark px-6 py-16 lg:px-14 lg:py-24 [[data-reservation-notice][hidden]+&]:pt-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionLabel>Was demnächst kommt</SectionLabel>
        <h2 className="font-serif text-[clamp(40px,5.5vw,80px)] font-light leading-none tracking-[-0.03em]">
          Abende, die man
          <br />
          nicht <em className="italic text-terra">vergisst.</em>
        </h2>

        <div
          className={cn(
            "mt-14 grid grid-cols-1 gap-6 md:grid-cols-2",
            // Vier Plakate passen in eine Reihe, sonst bleibt es bei drei Spalten.
            featured.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {featured.map((event) => (
            <article
              key={event.title}
              className="relative flex flex-col overflow-hidden rounded-sm border border-ink/10 bg-cream transition-transform duration-300 hover:-translate-y-1"
            >
              {event.poster && (
                <a
                  href={event.poster.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[2/3] w-full overflow-hidden bg-paper-dark"
                  aria-label={`Plakat ${event.title} als PDF öffnen`}
                >
                  <Image
                    src={event.poster.image}
                    alt={`Plakat ${event.title}`}
                    fill
                    sizes="(min-width: 1280px) 23vw, (min-width: 768px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-cream">
                    <span>Plakat als PDF</span>
                    <span aria-hidden>↗</span>
                  </div>
                </a>
              )}
              <div
                className={cn(
                  "flex flex-1 flex-col p-9",
                  // Vier schmale Karten: weniger Innenabstand, damit der Text Luft hat.
                  featured.length === 4 && "xl:p-6",
                )}
              >
                {event.date && (
                  <div className="mb-3 font-serif text-lg italic text-terra">
                    {event.date}
                  </div>
                )}
                <h3 className="font-serif text-2xl font-normal leading-tight">
                  {event.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {event.desc}
                </p>
                {event.highlight && (
                  <div className="mt-5 flex gap-3 rounded-sm bg-terra px-4 py-3 text-sm leading-snug text-cream">
                    <span aria-hidden className="mt-0.5 font-serif text-lg italic">
                      ✱
                    </span>
                    <span>{event.highlight}</span>
                  </div>
                )}
                <div className="mt-auto pt-6 text-xs uppercase tracking-[0.14em] text-terra">
                  {event.poster
                    ? "Telefonisch reservieren: 0171 6846350"
                    : "Auf Anfrage reservieren →"}
                </div>
              </div>
            </article>
          ))}
        </div>

        {dated.length > 0 && (
          <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-4 border-t border-ink/15 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {dated.map((event) => (
              <li key={event.title}>
                <span className="font-serif text-lg leading-tight">
                  {event.title}
                </span>
                <span className="mt-1 block font-serif text-sm italic text-terra">
                  {event.date}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/** Wiederkehrende Anlässe ohne festen Termin, weiter unten auf der Seite. */
export function OccasionsSection() {
  const others = EVENTS.filter(
    (event) => !event.poster && (!event.date || event.date === ON_REQUEST),
  );
  if (others.length === 0) return null;

  return (
    <section className="bg-paper-dark px-6 py-20 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="font-serif text-[clamp(32px,4vw,56px)] font-light leading-none tracking-[-0.03em]">
          Weitere Anlässe im Jahr
        </h2>
        <p className="mt-4 text-sm text-ink-soft">
          Termine auf Anfrage unter {SITE.contact.phoneMobil}.
        </p>
        <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((event) => (
            <li key={event.title}>
              <h3 className="font-serif text-lg font-normal leading-tight">
                {event.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {event.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
