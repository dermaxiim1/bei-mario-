import Image from "next/image";

import { isReservationNoticeActive, RESERVATION_NOTICE_END } from "@/lib/hours";
import { SITE } from "@/lib/site";

/**
 * Befristeter Hinweis direkt unter der Kopfzeile, mit Marios Plakat.
 *
 * Zwei Sicherungen für den Stichtag:
 * 1. Der Server lässt den Block weg, sobald die Seite nach dem Stichtag neu
 *    erzeugt wird (siehe `revalidate` in app/page.tsx).
 * 2. Das kleine Skript blendet ihn im Browser vor dem ersten Zeichnen aus,
 *    falls noch eine ältere Fassung der Seite ausgeliefert wird.
 *
 * Der Hero rückt per Geschwister-Selektor nach oben, solange der Hinweis steht.
 *
 * Auf dem Handy trägt das Plakat den Text (er steht vollständig im alt-Text),
 * darunter folgt nur der Anruf-Knopf. Ab `lg` steht der Text daneben.
 */
export function ReservationNotice() {
  if (!isReservationNoticeActive()) return null;

  const { title, text, cta, poster } = SITE.reservationNotice;

  return (
    <aside
      data-reservation-notice
      aria-label="Hinweis zur Weihnachtszeit"
      suppressHydrationWarning
      className="mt-[73px] bg-terra text-cream md:mt-[81px] lg:mt-[89px] [[data-hours-first]~&]:mt-0"
    >
      <div className="mx-auto grid max-w-[1440px] gap-x-14 gap-y-6 px-6 py-7 lg:grid-cols-[minmax(0,400px)_1fr] lg:items-center lg:px-14 lg:py-10 xl:gap-x-20">
        <Image
          src={poster.src}
          alt={poster.alt}
          width={poster.width}
          height={poster.height}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 400px, (min-width: 480px) 420px, calc(100vw - 48px)"
          className="mx-auto h-auto w-full max-w-[420px] rounded-sm shadow-[0_18px_40px_-18px_rgba(40,12,4,0.7)] lg:max-w-none"
        />
        <div>
          <h2 className="sr-only font-serif text-[44px] font-normal italic leading-[1.05] tracking-[-0.01em] lg:not-sr-only xl:text-[52px]">
            {title}
          </h2>
          <p className="mt-5 hidden max-w-[52ch] text-lg leading-relaxed lg:block">
            {text}
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:mt-8 lg:justify-start lg:gap-5">
            <a
              href={`tel:${SITE.contact.phoneMobilTel}`}
              className="inline-flex min-h-12 w-full max-w-[420px] items-center justify-center whitespace-nowrap rounded-full bg-cream px-7 py-3 text-sm font-semibold tracking-wider text-terra-deep transition-[transform,background-color] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream active:scale-[0.97] sm:w-auto [@media(hover:hover)_and_(pointer:fine)]:hover:bg-paper-dark"
            >
              {cta}
            </a>
            <span className="whitespace-nowrap text-base tabular-nums">
              {SITE.contact.phoneMobil}
            </span>
          </div>
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: `if(Date.now()>=${RESERVATION_NOTICE_END})document.currentScript.parentElement.hidden=true`,
        }}
      />
    </aside>
  );
}
