import { SITE } from "./site";

export type DayState =
  | { status: "open"; until: string }
  | { status: "closed"; nextOpen?: { dayLabel: string; from: string } };

function nowInBerlin(): Date {
  // Returns current wall-clock as a Date object in Europe/Berlin.
  // Reliable on the server during SSR.
  const fmt = new Intl.DateTimeFormat("de-DE", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = fmt.formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  return new Date(
    Number(get("year")),
    Number(get("month")) - 1,
    Number(get("day")),
    Number(get("hour")),
    Number(get("minute")),
  );
}

/** Kalendertag als "JJJJ-MM-TT" (Wanduhr Berlin, siehe nowInBerlin). */
function isoDay(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

type ClosurePeriod = (typeof SITE.holidayClosure.periods)[number];

/** Ferienzeitraum, in dem der Tag liegt, sonst undefined. */
export function currentClosure(now: Date = nowInBerlin()): ClosurePeriod | undefined {
  const day = isoDay(now);
  return SITE.holidayClosure.periods.find((p) => day >= p.from && day <= p.to);
}

/** Ferienzeiträume, die heute noch laufen oder noch kommen. */
export function upcomingClosures(now: Date = nowInBerlin()): ClosurePeriod[] {
  const day = isoDay(now);
  return SITE.holidayClosure.periods.filter((p) => p.to >= day);
}

/** Satz für den Hinweis, passend zu den noch offenen Zeiträumen. */
export function holidayNoticeText(now: Date = nowInBerlin()): string {
  const open = upcomingClosures(now);
  if (open.length === 0) return "";
  const last = open[open.length - 1];
  const between = open.length > 1 ? " Dazwischen haben wir wie gewohnt geöffnet." : "";
  return `Wir haben ${open.map((p) => p.text).join(" und ")} geschlossen.${between} Ab ${last.reopen}, sind wir wieder für euch da.`;
}

export const HOLIDAY_NOTICE_END = Date.parse(SITE.holidayClosure.until);

export function isHolidayNoticeActive(now: number = Date.now()): boolean {
  return now < HOLIDAY_NOTICE_END && upcomingClosures().length > 0;
}

export function getDayState(now: Date = nowInBerlin()): DayState {
  const closure = currentClosure(now);
  if (closure) {
    return {
      status: "closed",
      nextOpen: { dayLabel: `Betriebsferien, ab ${closure.reopenShort}`, from: "" },
    };
  }
  const dow = now.getDay(); // 0 = So
  const minutes = now.getHours() * 60 + now.getMinutes();
  const block = SITE.hours.find((b) => (b.days as readonly number[]).includes(dow));
  if (block && !block.closed && block.from && block.to) {
    const [fh, fm] = block.from.split(":").map(Number);
    const [th, tm] = block.to.split(":").map(Number);
    const start = fh * 60 + fm;
    const end = th * 60 + tm;
    if (minutes >= start && minutes < end) {
      return { status: "open", until: block.to };
    }
  }
  // Find next open block (today later, or upcoming day)
  const ordered = [...Array(7).keys()].map((i) => (dow + i) % 7);
  for (const d of ordered) {
    const b = SITE.hours.find((h) => (h.days as readonly number[]).includes(d));
    if (b && !b.closed && b.from && b.to) {
      // Same day later
      const [fh, fm] = b.from.split(":").map(Number);
      if (d === dow && fh * 60 + fm > minutes) {
        return { status: "closed", nextOpen: { dayLabel: "heute", from: b.from } };
      }
      if (d !== dow) {
        return { status: "closed", nextOpen: { dayLabel: b.dayLabel, from: b.from } };
      }
    }
  }
  return { status: "closed" };
}

export function todayLabel(state: DayState): string {
  if (state.status === "open") return `Heute geöffnet bis ${state.until}`;
  if (state.nextOpen) {
    const d = state.nextOpen.dayLabel;
    if (!state.nextOpen.from) return `Geschlossen · ${d} wieder geöffnet`;
    return d === "heute"
      ? `Heute geöffnet ab ${state.nextOpen.from}`
      : `Geschlossen · ${d} ab ${state.nextOpen.from}`;
  }
  return "Geschlossen";
}

/** Zeitpunkt (ms seit 1970), ab dem der Reservierungshinweis nicht mehr gezeigt wird. */
export const RESERVATION_NOTICE_END = Date.parse(SITE.reservationNotice.until);

export function isReservationNoticeActive(now: number = Date.now()): boolean {
  return now < RESERVATION_NOTICE_END;
}
