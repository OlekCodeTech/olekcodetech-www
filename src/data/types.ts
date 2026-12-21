/** Wspólne typy treści SEO: podstrony usług, strony lokalne, case studies. */

export type Faq = { q: string; a: string };

export type LandingSection = {
  title: string;
  text: string;
  /** Akapit z linkiem wewnętrznym pod tekstem sekcji: `{before} <a>{label}</a>{after}` */
  link?: { before: string; label: string; href: string; after?: string };
  bullets?: string[];
};

export type LandingPage = {
  /** Slug w adresie: https://olekcodetech.pl/<slug>/ (bez slashy) */
  slug: string;
  kind: "service" | "city";
  /** Slug nadrzędnej usługi z src/data/services.ts (np. "stronywww-aplikacje") */
  parent: string;
  /** H1 */
  title: string;
  /** <title>, max ~60 znaków */
  metaTitle: string;
  /** meta description, 140–160 znaków */
  metaDescription: string;
  /** Krótka etykieta nad H1 */
  eyebrow: string;
  /** 1–2 akapity wprowadzenia */
  lead: string[];
  /** 3–5 sekcji merytorycznych */
  sections: LandingSection[];
  /** 4–6 pytań do FAQ (FAQPage schema) */
  faq: Faq[];
  /** Slugi powiązanych stron (LandingPage lub usług) */
  related?: string[];
  /** Nazwa miasta w mianowniku, tylko dla kind="city" */
  city?: string;
  /** Miasto w miejscowniku ("w Wieluniu"), tylko dla kind="city" */
  cityLocative?: string;
  /**
   * Temat strony lokalnej: "www" (strony internetowe + miasto, domyślnie)
   * "dev" (programista / oprogramowanie na zamówienie + miasto)
   * "it" (pozostałe usługi lokalne: obsługa informatyczna, Microsoft 365, sklepy, automatyzacje)
   * albo "seo" (pozycjonowanie stron + miasto).
   */
  topic?: "www" | "dev" | "it" | "seo";
  /** Własny nagłówek końcowego wezwania do kontaktu (strony lokalne o usługach IT) */
  ctaTitle?: string;
  /** Własny wstęp do sekcji FAQ */
  faqLead?: string;
  /** Krótka etykieta do nawigacji, okruszków i stopki, np. "Programista Wieluń" */
  navLabel?: string;
  /** Pokaż pasek integracji (systemy, z którymi łączymy) pod treścią */
  integrations?: boolean;
  /**
   * Podstrona produktu InsERT (wymagania sieci partnerskiej): H1 = "Nazwa - przeznaczenie",
   * <title> = "H1 | OlekCodeTech", każdy nagłówek h2 zawiera nazwę produktu, adres = sam slug produktu.
   */
  product?: {
    /** Dokładna nazwa produktu, np. "Subiekt nexo PRO" */
    name: string;
    /** Linia: nexo, nexo PRO, GT albo usługa online */
    line: "nexo" | "nexo PRO" | "GT" | "online";
    /** Grafika produktu w public/, np. "/images/insert/subiekt-nexo.webp" */
    image?: string;
    /** Strona produktu u producenta */
    producerUrl: string;
  };
  /** Frazy kluczowe (pomocniczo, do keywords w meta) */
  keywords: string[];
  /** Tytuły realizacji z src/data/portfolio.ts do pokazania na stronie (3) */
  portfolio?: string[];
};

export type CaseStudy = {
  /** Slug w adresie: /portfolio/<slug>/ */
  slug: string;
  client: string;
  /** H1, np. "Sklep internetowy z 1000+ produktów dla WTA Perfekt" */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** Tytuł wpisu w src/data/portfolio.ts (do dopasowania obrazka i linku) */
  portfolioTitle: string;
  /** Obraz (jeśli inny niż w portfolio) */
  image?: string;
  url?: string;
  type: "strona" | "sklep" | "system";
  industry: string;
  location?: string;
  year: string;
  /** 1 akapit streszczenia */
  summary: string;
  /** Wyzwanie / punkt wyjścia, 1–2 akapity */
  challenge: string[];
  /** Co zrobiliśmy – punkty */
  scope: string[];
  /** Technologie */
  stack: string[];
  /** Efekt / stan po wdrożeniu, 1–2 akapity (bez zmyślonych liczb) */
  results: string[];
  /** Slugi usług z services.ts, które ta realizacja ilustruje */
  services: string[];
  /** Slugi LandingPage (opcjonalnie) */
  landings?: string[];
};
