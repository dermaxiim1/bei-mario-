import {
  getDayState,
  HOLIDAY_NOTICE_END,
  holidayNoticeText,
  isHolidayNoticeActive,
  todayLabel,
} from "@/lib/hours";
import { SITE } from "@/lib/site";

/**
 * Öffnungszeiten weit oben auf der Startseite, damit niemand bis zum Seitenende
 * suchen muss (Wunsch von Mario, 08.12.2026). Darüber, solange sie gelten,
 * die Betriebsferien zum Jahreswechsel.
 *
 * Der Ferienhinweis hat dieselben zwei Sicherungen wie der Reservierungshinweis:
 * Server lässt ihn nach `until` weg (revalidate), das Inline-Skript blendet ihn
 * bei einer älteren ausgelieferten Fassung im Browser aus.
 */
export function HoursBand({ first = false }: { first?: boolean }) {
  const dayState = getDayState();
  const closure = SITE.holidayClosure;

  return (
    <section
      id="oeffnungszeiten"
      aria-labelledby="oeffnungszeiten-titel"
      data-hours-first={first || undefined}
      className={[
        "scroll-mt-24 border-b border-ink/10 bg-paper-dark px-6 py-9 text-ink lg:px-14 lg:py-11",
        first ? "mt-[73px] md:mt-[81px] lg:mt-[89px]" : "",
      ].join(" ")}
    >
      <div className="mx-auto max-w-[1440px]">
        {isHolidayNoticeActive() && (
          <div
            suppressHydrationWarning
            className="mb-8 rounded-sm bg-terra px-6 py-5 text-cream lg:mb-10 lg:flex lg:items-baseline lg:gap-8 lg:px-8"
          >
            <p className="font-serif text-2xl italic leading-tight lg:shrink-0 lg:text-[28px]">
              {closure.title}
            </p>
            <p className="mt-2 text-base leading-relaxed lg:mt-0 lg:text-lg">
              {holidayNoticeText()}{" "}
              <span className="whitespace-nowrap">Euer Mario</span>
            </p>
            <script
              dangerouslySetInnerHTML={{
                __html: `if(Date.now()>=${HOLIDAY_NOTICE_END})document.currentScript.parentElement.hidden=true`,
              }}
            />
          </div>
        )}

        <div className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,300px)_minmax(0,760px)] lg:items-start">
          <div>
            <h2
              id="oeffnungszeiten-titel"
              className="font-serif text-[clamp(32px,3.6vw,44px)] font-light leading-none tracking-[-0.02em]"
            >
              Öffnungszeiten
            </h2>
            <p className="mt-3 text-sm leading-snug text-ink-soft">
              {SITE.hoursSeason.label}
            </p>
            <p className="mt-3 text-sm font-medium text-terra-deep" suppressHydrationWarning>
              {todayLabel(dayState)}
            </p>
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-6 sm:grid-cols-2 sm:gap-x-12">
            {SITE.hours.map((row) => (
              <div
                key={row.dayLabel}
                className="col-span-2 grid grid-cols-subgrid items-baseline border-b border-ink/10 py-2.5 sm:col-span-1 sm:grid-cols-[1fr_auto] sm:gap-x-6"
              >
                <dt className={row.closed ? "font-serif text-lg text-ink-soft" : "font-serif text-lg"}>
                  {row.dayLabel}
                </dt>
                <dd
                  className={[
                    "whitespace-nowrap text-right tabular-nums",
                    row.closed ? "italic text-ink-soft" : "",
                  ].join(" ")}
                >
                  {row.closed ? row.label : `${row.from} bis ${row.to} Uhr`}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
