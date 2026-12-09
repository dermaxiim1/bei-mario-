export type SiteHourBlock = {
  readonly dayLabel: string;
  readonly days: readonly number[];
  readonly closed?: boolean;
  readonly label?: string;
  readonly from?: string;
  readonly to?: string;
};

const HOURS: readonly SiteHourBlock[] = [
  { dayLabel: "Montag und Dienstag", days: [1, 2], closed: true, label: "Ruhetag" },
  { dayLabel: "Mittwoch", days: [3], from: "12:00", to: "19:00" },
  { dayLabel: "Donnerstag", days: [4], from: "12:00", to: "19:00" },
  { dayLabel: "Freitag", days: [5], from: "12:00", to: "19:30" },
  { dayLabel: "Samstag", days: [6], from: "13:00", to: "19:00" },
  { dayLabel: "Sonntag", days: [0], from: "12:00", to: "18:30" },
];

export const SITE = {
  name: "Bei Mario",
  tagline: "deutsche und asiatische Küche",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://bei-mario.vercel.app"),
  description:
    "Bei Mario in Hannover-List — deutsche und asiatische Küche im Gartenvereinsheim. Schnitzel, Curry, Tapas und mehr. Tisch reservieren unter 0511 631412.",
  owner: "Mario Wickremasinghe",
  founded: "1998",

  // Rechtliche Pflichtangaben (§ 5 DDG).
  // WICHTIG: Leere Felder werden im Impressum NICHT gerendert — so steht nie ein
  // Platzhalter live. Sobald Mario die Angabe liefert, hier eintragen; der Block
  // erscheint dann automatisch auf der Seite.
  legal: {
    // Rechtsform, z. B. "Einzelunternehmen". Leer = wird weggelassen.
    legalForm: "",
    // USt-IdNr. nach § 27a UStG, z. B. "DE123456789".
    vatId: "",
    // true, wenn Kleinunternehmer nach § 19 UStG (dann statt USt-IdNr. ein Hinweis).
    smallBusiness: false,
    // Registereintrag, z. B. "Amtsgericht Hannover, HRA 12345". Bei Einzelunternehmen
    // ohne Eintragung leer lassen.
    register: "",
    // Zuständige Behörde für die Gaststättenerlaubnis (§ 2 GastG) — nach
    // § 5 Abs. 1 Nr. 3 DDG anzugeben, weil die Tätigkeit zulassungspflichtig ist.
    supervisoryAuthority: "",
  },

  contact: {
    phoneFestnetz: "0511 631412",
    phoneFestnetzTel: "+49511631412",
    phoneMobil: "0171 6846350",
    phoneMobilTel: "+491716846350",
    email: "beimario@web.de",
    reservationEmail: "beimario@web.de",
  },

  address: {
    street: "Lister Damm 42",
    postalCode: "30163",
    city: "Hannover",
    district: "List",
    venue: "Gaststätte des KGV Tannenberg-Allee e.V.",
    googleMapsQuery: "Lister+Damm+42,+30163+Hannover",
    geo: { lat: 52.388, lng: 9.737 },
  },

  hours: HOURS,

  // Winterzeiten laut Marios Aushang vom 01.12.2026. Ab 1. April 2027 neu abfragen.
  hoursSeason: {
    label: "Winterzeiten vom 1. Dezember 2026 bis 31. März 2027",
    pdf: "/menu/oeffnungszeiten-winter-2026-27.pdf",
  },

  // Geschlossene Gesellschaft / private Veranstaltungen.
  // Tage oder Zeiträume einfach ergänzen bzw. entfernen; active steuert die Anzeige.
  closedForEvents: {
    active: false,
    dates: [] as readonly string[],
    reopen: "",
  },

  // Betriebsferien laut Marios Nachrichten vom 05.12. und 09.12.2026.
  // `from`/`to` = erster und letzter Schließtag (deutsche Zeit). Vergangene
  // Zeiträume blendet die Seite selbst aus; der ganze Hinweis verschwindet ab
  // `until`. „Heute geöffnet …“ und die Google-Daten (JSON-LD) richten sich danach.
  holidayClosure: {
    title: "Betriebsferien",
    until: "2027-01-20T00:00:00+01:00",
    periods: [
      {
        from: "2026-12-27",
        to: "2027-01-01",
        text: "vom 27. Dezember 2026 bis 1. Januar 2027",
        reopen: "Samstag, 2. Januar 2027",
        reopenShort: "2. Januar",
      },
      {
        from: "2027-01-07",
        to: "2027-01-19",
        text: "vom 7. bis 19. Januar 2027",
        reopen: "Mittwoch, 20. Januar 2027",
        reopenShort: "20. Januar",
      },
    ],
  },

  // Vorübergehender Reservierungshinweis oben auf der Startseite.
  // Verschwindet von selbst ab `until` (1. Januar 2027, 00:00 Uhr deutscher Zeit;
  // im Winter gilt MEZ = UTC+1). Danach kann der Block bleiben oder gelöscht werden.
  reservationNotice: {
    until: "2027-01-01T00:00:00+01:00",
    title: "Bitte vor dem Besuch anrufen",
    text: "Liebe Gäste, im Dezember finden bei uns viele Weihnachtsfeiern statt. An einzelnen Terminen sind wir deshalb ausgebucht oder haben eine geschlossene Gesellschaft. Bitte ruft uns bis einschließlich 31. Dezember vor eurem Besuch an und reserviert einen Tisch. Wir freuen uns auf euch!",
    cta: "Jetzt anrufen",
    // Marios Plakat (Vorlage 1122 × 1402 px, nicht hochgerechnet).
    poster: {
      src: "/images/events/poster-dezember-anrufen.jpg",
      width: 1122,
      height: 1402,
      alt: "Plakat von Bei Mario: Bitte vor dem Besuch anrufen. Im Dezember finden bei uns viele Weihnachtsfeiern statt. An manchen Tagen sind wir ausgebucht oder haben eine geschlossene Gesellschaft. Bitte reserviert bis zum 31. Dezember vor eurem Besuch telefonisch einen Tisch, Telefon 0171 6846350. Wir freuen uns auf euch!",
    },
  },

  nav: [
    { href: "#geschichte", label: "Geschichte" },
    { href: "#karte", label: "Karte" },
    { href: "#gerichte", label: "Gerichte" },
    { href: "#bilder", label: "Feiern" },
    { href: "#foodtruck", label: "Foodtruck" },
    { href: "#veranstaltungen", label: "Veranstaltungen" },
    { href: "#oeffnungszeiten", label: "Öffnungszeiten" },
  ] as const,

  social: {
    instagram: "",
    facebook: "",
  },
} as const;
