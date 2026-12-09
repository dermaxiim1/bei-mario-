export type GalleryImage = {
  src: string;
  alt: string;
  /**
   * custom Tailwind grid spans for the masonry-feel layout (12-col base).
   * Spans are tuned so the grid closes without gaps at base, sm and lg —
   * re-check the layout when adding or removing images.
   */
  className: string;
  /** Optionaler Bildausschnitt (CSS object-position), wenn das Motiv nicht mittig sitzt. */
  position?: string;
};

export const GALLERY: GalleryImage[] = [
  {
    src: "/images/gallery/gast-buffet.jpg",
    alt: "Gäste am Buffet im Gartenvereinsheim",
    className: "col-span-12 row-span-2 sm:col-span-6 lg:col-span-5 lg:row-span-4",
  },
  {
    src: "/images/gallery/buffet-garten.jpg",
    alt: "Buffet im Garten an einem Sommerabend",
    className: "col-span-6 row-span-2 lg:col-span-4",
  },
  {
    src: "/images/gallery/spiesse.jpg",
    alt: "Frisch gegrillte Spieße vom Holzkohlegrill",
    className: "col-span-6 row-span-2 lg:col-span-3 lg:row-span-3",
  },
  {
    src: "/images/gallery/paella-event.jpg",
    alt: "Paella zum spanischen Tapas-Tag",
    className: "col-span-6 row-span-2 lg:col-span-4",
  },
  {
    src: "/images/gallery/buffet-antipasti.jpg",
    alt: "Antipasti-Auswahl auf dem Buffet",
    className: "col-span-6 row-span-2 lg:col-span-3 lg:row-span-3",
  },
  {
    src: "/images/gallery/zutaten-korb.jpg",
    alt: "Frische Zutaten im Korb",
    className: "col-span-6 row-span-2 lg:col-span-5",
  },
  {
    src: "/images/gallery/buffet-wraps.jpg",
    alt: "Wraps und Häppchen auf dem Buffet",
    className: "col-span-6 row-span-2 lg:col-span-4",
  },
  {
    src: "/images/gallery/paella-meeresfruechte.jpg",
    alt: "Frisch zubereitete Paella mit Meeresfrüchten und Erbsen",
    className: "col-span-6 row-span-2 lg:col-span-3 lg:row-span-3",
  },
  {
    src: "/images/gallery/tisch-spareribs.jpg",
    alt: "Gedeckter Tisch von oben mit Spareribs, Ofenkartoffeln mit Gemüse und Oliven, Krautsalat und Baguette",
    className: "col-span-6 row-span-2 sm:row-span-4 lg:col-span-3 lg:row-span-3",
  },
  {
    src: "/images/gallery/tapas-platte.jpg",
    alt: "Tapas-Platte mit Serrano-Schinken, Manchego und Samosas",
    className: "col-span-12 row-span-2 sm:col-span-6 lg:col-span-6 lg:row-span-3",
  },
  {
    src: "/images/gallery/buffet-warmhaltung.jpg",
    alt: "Festbuffet mit warmen Hauptgängen, Beilagen und Soßen",
    className: "col-span-6 row-span-2 lg:col-span-4 lg:row-span-3",
  },
  {
    src: "/images/gallery/sektempfang-erdbeere.jpg",
    alt: "Sektempfang im Garten — Prosecco und Orangensaft mit Erdbeere",
    className: "col-span-6 row-span-2 lg:col-span-4 lg:row-span-3",
  },
  {
    src: "/images/gallery/cupcakes-feier.jpg",
    alt: "Cupcake-Etagere zur Hochzeitsfeier mit essbaren Blüten",
    className: "col-span-12 row-span-2 sm:col-span-6 lg:col-span-4 lg:row-span-3",
  },
  {
    src: "/images/gallery/buffet-tapas-spanien.jpg",
    alt: "Langes Tapas-Buffet unter der spanischen Flagge mit Pimientos, Oliven, Soßen, Datteln im Speckmantel und Salaten",
    className: "col-span-6 row-span-4 lg:col-span-4 lg:row-span-4",
  },
  {
    src: "/images/gallery/buffet-tafel-salate.jpg",
    alt: "Buffettafel mit Bulgur-Salat, Melonen-Feta-Salat, gefüllten Paprika und Kroketten",
    className: "col-span-6 row-span-2 lg:col-span-4 lg:row-span-4",
    position: "center 75%",
  },
  {
    src: "/images/gallery/paella-weihnachtsfeier-saal.jpg",
    alt: "Große Pfanne Paella mit Muscheln vor dem festlich gedeckten Saal zur Weihnachtsfeier",
    className: "col-span-6 row-span-2 lg:col-span-4 lg:row-span-4",
    position: "center 82%",
  },
];
