import type { Faq } from "./types";
import { site } from "./site";

/**
 * Pytania na stronie głównej: krótkie, samodzielne odpowiedzi o firmie.
 * Pisane tak, żeby dało się je zacytować bez reszty strony (wyszukiwarki i asystenci AI).
 */
export const homeFaq: Faq[] = [
  {
    q: "Czym zajmuje się OlekCodeTech?",
    a: "OlekCodeTech to firma technologiczna z Wielunia, działająca od 2019 roku. Tworzymy strony internetowe i sklepy WooCommerce, budujemy aplikacje dedykowane (CRM, panele klienta, systemy rezerwacji, oprogramowanie dla transportu), wdrażamy automatyzacje i integracje systemów, sprzedajemy i wdrażamy programy InsERT oraz prowadzimy stałą obsługę informatyczną firm.",
  },
  {
    q: "Gdzie działa OlekCodeTech?",
    a: `Siedzibę mamy w Wieluniu przy ${site.address.street}. Na miejscu pracujemy w Wieluniu i okolicy: w Wieruszowie, Kępnie, Kluczborku, Sieradzu, Zduńskiej Woli i Częstochowie. Z firmami z pozostałych części Polski, między innymi z Łodzi i Wrocławia, pracujemy zdalnie.`,
  },
  {
    q: "Czy OlekCodeTech jest Partnerem InsERT?",
    a: "Tak. Jesteśmy Partnerem InsERT: sprzedajemy i wdrażamy programy Subiekt, Rachmistrz, Rewizor, Gratyfikant i Gestor w liniach nexo, nexo PRO i GT, przygotowujemy je do KSeF, łączymy Subiekta ze sklepem internetowym i wspieramy informatycznie biura rachunkowe.",
  },
  {
    q: "Czy OlekCodeTech prowadzi obsługę informatyczną firm?",
    a: "Tak. Prowadzimy stałą opiekę IT i helpdesk: aktualizacje, kopie zapasowe, monitoring, pocztę i dokumenty w Microsoft 365 lub Google Workspace, serwery i bazy danych. Firmom z Wielunia i okolic pomagamy na miejscu, pozostałym zdalnie.",
  },
  {
    q: "Ile kosztuje strona internetowa albo program na zamówienie?",
    a: "Cena zależy od zakresu, dlatego nie podajemy jej z góry w cenniku. Po bezpłatnej, 30-minutowej konsultacji przygotowujemy wycenę ze stałą ceną i terminem. Większe projekty dzielimy na etapy i zaczynamy od najmniejszej części, która daje efekt.",
  },
  {
    q: "Jak zacząć współpracę z OlekCodeTech?",
    a: `Zadzwoń pod ${site.phone}, napisz na ${site.email} albo wyślij formularz na stronie kontaktowej. Pierwsza rozmowa trwa około 30 minut, jest bezpłatna i kończy się konkretną propozycją kolejnego kroku.`,
  },
];
