import { About } from "@/components/sections/about";
import {
  EventsSection,
  OccasionsSection,
} from "@/components/sections/events-section";
import { FoodtruckSection } from "@/components/sections/foodtruck-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { Hero } from "@/components/sections/hero";
import { HoursBand } from "@/components/sections/hours-band";
import { MenuCards } from "@/components/sections/menu-cards";
import { ReservationNotice } from "@/components/sections/reservation-notice";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { TageskarteSection } from "@/components/sections/tageskarte-section";
import { VisitSection } from "@/components/sections/visit-section";
import { isHolidayNoticeActive, isReservationNoticeActive } from "@/lib/hours";
import { restaurantJsonLd } from "@/lib/json-ld";

// Stündlich neu erzeugen: so stimmt "Heute geöffnet …" und der befristete
// Reservierungshinweis fällt nach dem Stichtag auch serverseitig weg.
export const revalidate = 3600;

export default function HomePage() {
  // Solange der Hinweis läuft, stehen die kommenden Termine direkt darunter.
  // Danach rücken sie wieder an ihren Platz weiter unten.
  const eventsOnTop = isReservationNoticeActive();
  // Öffnungszeiten (mit Betriebsferien) stehen ganz oben unter der Kopfzeile,
  // solange einer der befristeten Hinweise gilt; sonst direkt unter dem Hero.
  const hoursOnTop = eventsOnTop || isHolidayNoticeActive();

  return (
    <main>
      {hoursOnTop && <HoursBand first />}
      <ReservationNotice />
      {eventsOnTop && <EventsSection />}
      <Hero />
      {!hoursOnTop && <HoursBand />}
      <MenuCards />
      <TageskarteSection />
      <About />
      <GallerySection />
      <FoodtruckSection />
      {!eventsOnTop && <EventsSection />}
      <OccasionsSection />
      <ReviewsSection />
      <VisitSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
      />
    </main>
  );
}
