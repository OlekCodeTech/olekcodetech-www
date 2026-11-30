import type { LandingPage } from "./types";

/**
 * Lokalne strony o pozycjonowaniu (topic: "seo"): Wieluń, Sieradz, Zduńska Wola, Wieruszów.
 * Każda strona jest napisana osobno – inna kolejność sekcji, inne branże i inne pytania FAQ.
 * To nie są kopie z podmienioną nazwą miasta. Bez cen, liczb i obietnic pozycji.
 */
export const seoCityLandings: LandingPage[] = [
  // ---------------------------------------------------------------------------
  // 1. POZYCJONOWANIE STRON – WIELUŃ (siedziba firmy)
  // ---------------------------------------------------------------------------
  {
    slug: "pozycjonowanie-stron-wielun",
    kind: "city",
    parent: "seo-content-marketing",
    topic: "seo",
    navLabel: "Pozycjonowanie Wieluń",
    title: "Pozycjonowanie stron Wieluń – lokalne SEO dla firm z Wielunia i powiatu",
    metaTitle: "Pozycjonowanie stron Wieluń – lokalne SEO | OlekCodeTech",
    metaDescription:
      "Pozycjonowanie stron i wizytówek Google dla firm z Wielunia. Firma na miejscu, ul. Liliowa 3, raporty z Search Console. Umów bezpłatną konsultację 30 minut.",
    eyebrow: "Pozycjonowanie lokalne · Wieluń i powiat wieluński",
    city: "Wieluń",
    cityLocative: "w Wieluniu",
    lead: [
      "OlekCodeTech to firma z Wielunia, która prowadzi pozycjonowanie stron i wizytówek Google dla lokalnych firm: usługowych, handlowych, produkcyjnych i gastronomicznych. Biuro mamy przy ul. Liliowej 3, działamy od 2019 roku. Pozycjonowanie lokalne opieramy na danych z Google Search Console, a poprawki na stronie wdrażamy sami, bo strony i sklepy internetowe też budujemy.",
      "W Wieluniu klient najczęściej wpisuje w telefonie usługę i nazwę miasta, patrzy na mapę, opinie i kilka pierwszych wyników, po czym dzwoni. Naszym zadaniem jest sprawić, żeby wśród firm, które wtedy zobaczy, była Wasza – i żeby po wejściu na stronę od razu wiedział, czym się zajmujecie i jak się z Wami skontaktować.",
    ],
    sections: [
      {
        title: "Pozycjonowanie Wieluń – jak klienci z miasta i powiatu szukają firm",
        text: "Mieszkańcy Wielunia i okolicznych gmin rzadko wpisują w Google samą nazwę usługi. Dopisują miasto – „hurtownia budowlana Wieluń”, „mechanik Wieluń”, „cukiernia Wieluń” – albo zdają się na telefon, który sam podpowiada firmy w pobliżu. Przy takich zapytaniach Google pokazuje najpierw mapę z trzema firmami, a dopiero pod nią zwykłe wyniki. Dlatego pozycjonowanie w Wieluniu to zawsze dwie rzeczy naraz: wizytówka, która ma szansę trafić do tej trójki, i strona, która pojawia się pod mapą. Zanim cokolwiek zmienimy, sprawdzamy w Search Console, na jakie zapytania Wasza strona już się wyświetla, z których są kliknięcia, a które kończą się na drugiej stronie wyników.",
        bullets: [
          "Lista zapytań z nazwą miasta, na które strona jest już widoczna",
          "Zapytania tuż za pierwszą stroną wyników, które najłatwiej podciągnąć",
          "Porównanie z firmami, które dziś zajmują mapę i pierwsze wyniki",
          "Wybór kilku usług, które mają przynosić telefony",
        ],
      },
      {
        title: "Wizytówka Google – pierwszy kontakt klienta z firmą z Wielunia",
        text: "Wiele osób w ogóle nie wchodzi na stronę: znajduje numer w wizytówce, sprawdza godziny otwarcia i dzwoni albo włącza nawigację. Profil Firmy w Google trzeba więc traktować tak samo poważnie jak stronę. Ustawiamy właściwą kategorię główną i dodatkowe, opisujemy usługi, zaznaczamy obszar działania – także gminy powiatu wieluńskiego, do których dojeżdżacie. Dodajemy zdjęcia realizacji, lokalu i zespołu, a potem regularnie publikujemy wpisy. Pomagamy też ułożyć prosty sposób proszenia klientów o opinie i odpowiadania na nie, również na te krytyczne. Pilnujemy, żeby nazwa, adres i telefon były identyczne w wizytówce, na stronie i w katalogach firm.",
        bullets: [
          "Kategorie, opis, lista usług i obszar działania",
          "Zdjęcia realizacji i regularne wpisy",
          "Sposób zbierania opinii, który da się utrzymać na co dzień",
          "Spójne dane firmy na stronie, w wizytówce i w katalogach",
        ],
      },
      {
        title: "Pozycjonowanie stron Wieluń – osobna podstrona dla każdej usługi",
        text: "Najczęstszy problem lokalnych stron to jedna podstrona „Oferta”, na której wymieniono wszystko po przecinku. Google nie ma wtedy czego pokazać na konkretne zapytanie. Porządkujemy strukturę tak, żeby każda ważna usługa miała własną podstronę z opisem, zdjęciami, odpowiedziami na typowe pytania i wyraźnym kontaktem. Poprawiamy tytuły i opisy widoczne w wynikach wyszukiwania, nagłówki oraz linki między podstronami. Jeśli kilka tekstów walczy o to samo zapytanie, łączymy je w jeden mocniejszy. Dla hurtowni i zakładów produkcyjnych z Wielunia zwykle oznacza to uporządkowanie katalogu: kategorie produktów z opisami zamiast samych zdjęć i plików PDF.",
        bullets: [
          "Podstrony usług zamiast jednej strony „o wszystkim”",
          "Tytuły i opisy, które zachęcają do kliknięcia",
          "Łączenie tekstów, które konkurują ze sobą o to samo zapytanie",
          "Kategorie i opisy produktów w katalogach i sklepach",
          "Dane strukturalne LocalBusiness, Service i FAQ",
        ],
      },
      {
        title: "SEO Wieluń od strony technicznej – poprawki wdrażamy sami",
        text: "Samo zalecenie „przyspieszyć stronę” niewiele daje, jeśli nie ma kto go wykonać. Budujemy strony i sklepy na WordPressie, WooCommerce i w Next.js, więc poprawki techniczne robimy we własnym zakresie, bez odsyłania Was do kolejnej firmy. Sprawdzamy szybkość ładowania na telefonach, to, czy Google poprawnie indeksuje podstrony, mapę strony i przekierowania. Szczególnie pilnujemy przebudowy strony: stare adresy muszą prowadzić na nowe, inaczej wypracowana widoczność znika z dnia na dzień. Jeżeli obecna strona jest zbudowana tak, że nie da się jej sensownie poprawić, mówimy to wprost i pokazujemy, co dokładnie blokuje wzrost.",
        bullets: [
          "Szybkość strony na telefonach",
          "Indeksacja, mapa strony, przekierowania 301",
          "Kontrola widoczności po przebudowie lub zmianie domeny",
          "Bieżące śledzenie błędów w Search Console",
        ],
      },
      {
        title: "Treści, które odpowiadają na pytania klientów z okolicy",
        text: "Gdy podstawy są uporządkowane, widoczność buduje się treścią. Nie chodzi o teksty pisane dla wyszukiwarki, tylko o odpowiedzi na pytania, które i tak słyszycie przez telefon: ile coś trwa, od czego zależy cena, czym różnią się dwa rozwiązania, czy dojeżdżacie do danej miejscowości. Tematy dobieramy na podstawie zapytań z Search Console i rozmowy z Wami, bo to Wy znacie swoich klientów. Teksty piszemy zwykłym językiem i podpinamy do podstron usług, żeby czytelnik miał krok do kontaktu. Jedna dobrze opisana realizacja z okolicy bywa warta więcej niż kilka ogólnych artykułów.",
        bullets: [
          "Poradniki i odpowiedzi na pytania zadawane przez klientów",
          "Opisy realizacji z Wielunia i powiatu",
          "Sekcje pytań i odpowiedzi na podstronach usług",
          "Linki z artykułów do stron, które mają sprzedawać",
        ],
      },
      {
        title: "Jak pracujemy z firmami z Wielunia i co dostajecie co miesiąc",
        text: "Zaczynamy od bezpłatnej konsultacji, która trwa 30 minut – w biurze przy ul. Liliowej 3, u Was w firmie albo przez telefon. Po wstępnej analizie strony i wizytówki dostajecie wycenę ze stałą ceną i opisanym zakresem prac. Co miesiąc przesyłamy krótki raport: kliknięcia i wyświetlenia z Google, pozycje ustalonych na początku zapytań, porównanie z poprzednim miesiącem i plan na kolejny. Gdy coś spada, sprawdzamy, czy to sezon, zmiana w Google, czy błąd na stronie, i mówimy o tym otwarcie. Dostępy do strony, wizytówki i Search Console pozostają Wasze.",
        bullets: [
          "Bezpłatna konsultacja 30 minut – na miejscu w Wieluniu lub telefonicznie",
          "Wycena ze stałą ceną i zakresem przed startem",
          "Comiesięczny raport na danych z Google Search Console",
          "Lista zadań na kolejny miesiąc",
          "Dostępy i konta po stronie klienta",
        ],
      },
    ],
    faq: [
      {
        q: "Kto zajmuje się pozycjonowaniem stron w Wieluniu?",
        a: "Pozycjonowanie stron w Wieluniu prowadzi między innymi OlekCodeTech Sp. z o.o. z biurem przy ul. Liliowej 3. Działamy od 2019 roku. Zajmujemy się audytem SEO, poprawkami technicznymi, treściami, wizytówką Google i comiesięcznym raportowaniem. Budujemy też strony i sklepy, więc zmiany wdrażamy sami. Telefon: +48 882 715 667.",
      },
      {
        q: "Po jakim czasie widać efekty pozycjonowania lokalnego?",
        a: "Pierwsze zmiany pojawiają się zwykle po kilku tygodniach od wdrożenia poprawek, a wyraźne efekty po kilku miesiącach. W Wieluniu konkurencja w wynikach lokalnych jest mniejsza niż w dużych miastach, więc zadbana wizytówka i uporządkowana strona działają tu stosunkowo szybko. Nikt rzetelny nie zagwarantuje jednak konkretnej pozycji – nie robimy tego i my.",
      },
      {
        q: "Czy wystarczy sama wizytówka Google, bez strony internetowej?",
        a: "Wizytówka bez strony może pojawiać się w mapie, ale ma mniej argumentów. Google ocenia firmę także na podstawie strony podpiętej do profilu, a klient często chce przed telefonem zobaczyć ofertę i realizacje. Jeśli nie macie strony, zaczynamy od wizytówki i prostej strony z podstronami usług – jedno i drugie możemy przygotować sami.",
      },
      {
        q: "Ile kosztuje pozycjonowanie strony firmy z Wielunia?",
        a: "Zależy od liczby usług, stanu strony i tego, jak mocna jest konkurencja w Waszej branży. Nie mamy sztywnego cennika. Po bezpłatnej konsultacji i wstępnej analizie przedstawiamy stałą miesięczną cenę z opisanym zakresem prac, więc przed startem wiecie, za co płacicie.",
      },
      {
        q: "Czy możemy spotkać się osobiście w Wieluniu?",
        a: "Tak, to dla nas najprostsza forma. Zapraszamy do biura przy ul. Liliowej 3 albo przyjeżdżamy do Was – w Wieluniu i w gminach powiatu wieluńskiego. Bieżące sprawy załatwiamy potem mailem i telefonicznie, a raport omawiamy tak, jak Wam wygodnie.",
      },
      {
        q: "Mamy starą stronę. Czy trzeba robić nową, żeby zacząć pozycjonowanie?",
        a: "Nie zawsze. Najpierw sprawdzamy, co da się poprawić na obecnej stronie: strukturę, treści, szybkość, błędy indeksowania. Nową stronę proponujemy dopiero wtedy, gdy stara technicznie blokuje wzrost albo nie pozwala zmienić układu podstron. Przy przebudowie pilnujemy przekierowań, żeby nie stracić dotychczasowej widoczności.",
      },
    ],
    ctaTitle: "Chcesz być wyżej w Google w Wieluniu?",
    faqLead: "Odpowiedzi na pytania, które najczęściej zadają nam firmy z Wielunia zainteresowane pozycjonowaniem.",
    related: [
      "strony-internetowe-wielun",
      "audyt-seo",
      "seo-techniczne",
      "pozycjonowanie-stron-wielun-sieradz-zdunska-wola",
    ],
    keywords: [
      "pozycjonowanie stron Wieluń",
      "pozycjonowanie Wieluń",
      "SEO Wieluń",
      "pozycjonowanie lokalne Wieluń",
      "wizytówka Google Wieluń",
      "agencja SEO Wieluń",
      "audyt SEO Wieluń",
    ],
    portfolio: ["Restauracja Incognito", "Hurtownia Budowlana Panek", "DS Paliwa"],
  },

  // ---------------------------------------------------------------------------
  // 2. POZYCJONOWANIE STRON – SIERADZ (ok. 45 km)
  // ---------------------------------------------------------------------------
  {
    slug: "pozycjonowanie-stron-sieradz",
    kind: "city",
    parent: "seo-content-marketing",
    topic: "seo",
    navLabel: "Pozycjonowanie Sieradz",
    title: "Pozycjonowanie stron Sieradz – SEO lokalne dla firm z Sieradza i powiatu sieradzkiego",
    metaTitle: "Pozycjonowanie stron Sieradz – SEO lokalne | OlekCodeTech",
    metaDescription:
      "Pozycjonowanie stron w Sieradzu: audyt, podstrony usług, wizytówka Google i opinie, raport co miesiąc. Dojeżdżamy z Wielunia. Bezpłatna konsultacja 30 minut.",
    eyebrow: "Pozycjonowanie lokalne · Sieradz i powiat sieradzki",
    city: "Sieradz",
    cityLocative: "w Sieradzu",
    lead: [
      "Pozycjonowanie stron w Sieradzu prowadzimy z Wielunia – to około 45 km, więc na spotkanie przyjeżdżamy, a codzienną pracę wykonujemy zdalnie. OlekCodeTech działa od 2019 roku i zajmuje się audytem SEO, poprawkami technicznymi, treściami oraz wizytówką Google dla firm z Sieradza i powiatu sieradzkiego.",
      "Sieradz jest największym i najbardziej konkurencyjnym rynkiem w naszej okolicy. W wielu branżach o pierwsze miejsca stara się tu kilka firm, które mają już zadbane strony i sporo opinii. Dlatego nie zaczynamy od obietnic, tylko od sprawdzenia, w jakim miejscu jesteście dziś i co realnie da się poprawić w najbliższych miesiącach.",
    ],
    sections: [
      {
        title: "Pozycjonowanie Sieradz – zaczynamy od audytu, nie od listy fraz",
        text: "Zanim zaproponujemy zakres prac, oglądamy trzy rzeczy. Po pierwsze dane z Google Search Console: na jakie zapytania strona się wyświetla, ile z nich kończy się kliknięciem i które podstrony w ogóle pracują. Po drugie samą stronę – szybkość, strukturę, tytuły, treści i błędy indeksowania. Po trzecie konkurencję: kto zajmuje mapę i pierwsze wyniki na zapytania takie jak „biuro rachunkowe Sieradz” czy „pomoc drogowa Sieradz” i czym się wyróżnia. Wynikiem jest krótka lista: co poprawić w pierwszej kolejności, co może poczekać i czego nie warto ruszać. Dopiero na tej podstawie ustalamy kilka usług, na których widoczności zależy Wam najbardziej.",
        bullets: [
          "Analiza zapytań, kliknięć i podstron w Search Console",
          "Przegląd techniczny i przegląd treści strony",
          "Porównanie z firmami z pierwszych wyników w Sieradzu",
          "Lista działań ułożona od najważniejszych",
        ],
      },
      {
        title: "Opinie i wizytówka Google w konkurencyjnej branży",
        text: "W Sieradzu sama obecność w mapie nie wystarcza – klient widzi obok siebie kilka firm i porównuje ocenę, liczbę opinii oraz zdjęcia. Porządkujemy Profil Firmy w Google: kategorie, listę usług, opis, godziny, obszar działania. Najwięcej pracy wkładamy jednak w to, co zależy od Was na co dzień, czyli w opinie. Pomagamy przygotować prosty sposób proszenia o nie po zakończonej usłudze – link, kod do zeskanowania, krótką wiadomość. Pokazujemy, jak odpowiadać na opinie nieprzychylne, bo spokojna odpowiedź często robi lepsze wrażenie niż sama piątka. Opinii nie kupujemy i nie piszemy za klientów; to łamie zasady Google i prędzej czy później szkodzi firmie.",
        bullets: [
          "Uporządkowanie kategorii, usług i opisu w wizytówce",
          "Zdjęcia i regularne wpisy",
          "Stały sposób zbierania opinii od prawdziwych klientów",
          "Wzory odpowiedzi na opinie, także te trudne",
          "Te same dane firmy na stronie, w wizytówce i w katalogach",
        ],
      },
      {
        title: "Pozycjonowanie stron Sieradz – mocne podstrony usług",
        text: "Przy większej konkurencji wygrywa strona, która na dane zapytanie odpowiada najpełniej. Każda usługa powinna mieć własną podstronę: co obejmuje, dla kogo jest, jak przebiega, na jakim terenie działacie, do tego realizacje i najczęstsze pytania. Firmom transportowym i pomocy drogowej opisujemy osobno rodzaje usług i obszar działania, warsztatom – poszczególne naprawy, biurom i gabinetom – zakres obsługi. Jeżeli pracujecie w całym powiecie, sprawdzamy, czy mają sens osobne podstrony dla Warty, Złoczewa czy Błaszek. Mają, gdy da się na nich napisać coś prawdziwego o pracy w danym miejscu. Nie tworzymy kilkunastu identycznych tekstów z podmienioną nazwą miejscowości, bo Google traktuje je jak kopie.",
        bullets: [
          "Rozbudowane podstrony usług z realizacjami i pytaniami klientów",
          "Tytuły i opisy pisane pod kliknięcie w wynikach",
          "Podstrony miejscowości tylko tam, gdzie mają własną treść",
          "Linkowanie wewnętrzne do stron, które mają przynosić zapytania",
        ],
      },
      {
        title: "SEO Sieradz – technika strony i dane strukturalne",
        text: "Treść nie pomoże, jeśli strona ładuje się wolno albo Google nie indeksuje połowy podstron. W ramach SEO technicznego sprawdzamy szybkość na telefonach, mapę strony, przekierowania, zduplikowane adresy i komunikaty w Search Console. Dodajemy dane strukturalne, dzięki którym wyszukiwarka jednoznacznie rozpoznaje firmę, adres, usługi i sekcje pytań. Ponieważ sami budujemy strony na WordPressie, WooCommerce i w Next.js, poprawki wprowadzamy bezpośrednio, również na stronach wykonanych przez kogoś innego – potrzebujemy tylko dostępu. Gdy trafimy na ograniczenie, którego nie da się obejść, opisujemy je i proponujemy rozwiązanie.",
        bullets: [
          "Szybkość ładowania i wygoda na telefonie",
          "Indeksacja, mapa strony, przekierowania",
          "Dane strukturalne firmy, usług i FAQ",
          "Praca także na stronach zbudowanych przez inne firmy",
        ],
      },
      {
        title: "Pozycjonowanie lokalne a reklamy Google – co wybrać na początek",
        text: "Firmy z Sieradza często pytają, czy zamiast pozycjonowania nie lepiej po prostu włączyć reklamy. To nie jest wybór jedno albo drugie. Reklama daje ruch od pierwszego dnia, ale tylko tak długo, jak za nią płacicie. Pozycjonowanie lokalne buduje widoczność powoli, za to zostaje ona na dłużej. W branżach, w których konkurencja jest duża, a zapytania potrzebne od razu, rozsądnie jest uruchomić kampanię na start i równolegle pracować nad stroną i wizytówką. Z czasem udział reklam można zmniejszać. Uporządkowana strona pomaga zresztą obu kanałom: lepiej zamienia wejścia na telefony, bez względu na to, skąd przyszedł klient.",
      },
      {
        title: "Współpraca z firmą z Sieradza – spotkania, raport, zakres",
        text: "Pierwsza rozmowa to bezpłatna konsultacja trwająca 30 minut: telefonicznie, na wideorozmowie albo u Was w Sieradzu. Po analizie dostajecie wycenę ze stałą ceną i zakresem. Co miesiąc przesyłamy raport z danymi z Search Console – kliknięcia, wyświetlenia, pozycje ustalonych zapytań – oraz opis tego, co zrobiliśmy i co planujemy. Pokazujemy też, jak wprowadzone zmiany zadziałały po kilku tygodniach, bo nie każda poprawka daje efekt od razu.",
        bullets: [
          "Bezpłatna konsultacja 30 minut – zdalnie lub w Sieradzu",
          "Stała cena i zakres znane przed startem",
          "Raport miesięczny i plan na kolejny miesiąc",
          "Jedna osoba do kontaktu",
        ],
      },
    ],
    faq: [
      {
        q: "Czy obsługujecie firmy z Sieradza, skoro macie siedzibę w Wieluniu?",
        a: "Tak. Sieradz i powiat sieradzki to jeden z naszych głównych obszarów pracy poza Wieluniem. Dzieli nas około 45 km, więc przyjeżdżamy na spotkania, a bieżące prace nad stroną i wizytówką prowadzimy zdalnie. Siedziba: OlekCodeTech Sp. z o.o., ul. Liliowa 3, Wieluń, tel. +48 882 715 667.",
      },
      {
        q: "Czy da się wejść do pierwszej trójki w mapie Google w Sieradzu?",
        a: "Da się, ale nikt uczciwy tego nie zagwarantuje. O miejscu w mapie decyduje między innymi odległość szukającego od firmy, dopasowanie kategorii i usług, opinie oraz jakość strony. Na część z tych rzeczy mamy wpływ i nad nimi pracujemy. W Sieradzu, gdzie konkurencja jest większa, trzeba liczyć się z kilkoma miesiącami systematycznej pracy.",
      },
      {
        q: "Stronę zrobiła nam inna firma. Czy możecie ją pozycjonować?",
        a: "Tak. Potrzebujemy dostępu do panelu strony, Search Console i wizytówki Google. Zaczynamy od sprawdzenia, co da się poprawić na istniejącej stronie. Jeśli jakaś zmiana wymaga ingerencji w kod albo motyw, wykonujemy ją sami lub ustalamy to z dotychczasowym wykonawcą – tak, jak wolicie.",
      },
      {
        q: "Czy można kupić opinie, żeby szybciej podnieść ocenę wizytówki?",
        a: "Nie robimy tego i odradzamy. Kupione opinie są niezgodne z zasadami Google, mogą zostać usunięte, a w skrajnym przypadku skończyć się ograniczeniem profilu. Lepiej działa prosty nawyk: prośba o opinię po każdej dobrze wykonanej usłudze. Pomagamy go wprowadzić.",
      },
      {
        q: "Działamy w całym powiecie sieradzkim. Czy potrzebujemy podstrony dla każdej miejscowości?",
        a: "Tylko tam, gdzie ma to treściowe uzasadnienie. Podstrona dla Warty czy Złoczewa ma sens, jeśli opisuje faktyczną pracę w tym miejscu – dojazd, realizacje, zakres. Kilkanaście kopii z podmienioną nazwą miejscowości nie pomaga, a potrafi zaszkodzić całej stronie. Obszar działania zaznaczamy też w wizytówce Google.",
      },
      {
        q: "Jak rozliczacie pozycjonowanie – za efekt czy abonament?",
        a: "Pracujemy za stałą miesięczną cenę z opisanym zakresem prac, ustaloną po bezpłatnej konsultacji i wstępnej analizie. Nie rozliczamy się za pozycje pojedynczych fraz, bo taki model zachęca do wybierania zapytań łatwych, a nie tych, które przynoszą klientów. Postęp widzicie co miesiąc w raporcie.",
      },
    ],
    ctaTitle: "Chcesz wyprzedzić konkurencję w Google w Sieradzu?",
    faqLead: "Pytania, które słyszymy od firm z Sieradza przed rozpoczęciem pozycjonowania.",
    related: [
      "strony-internetowe-sieradz",
      "audyt-seo",
      "seo-techniczne",
      "pozycjonowanie-stron-wielun-sieradz-zdunska-wola",
    ],
    keywords: [
      "pozycjonowanie stron Sieradz",
      "pozycjonowanie Sieradz",
      "SEO Sieradz",
      "pozycjonowanie lokalne Sieradz",
      "wizytówka Google Sieradz",
      "audyt SEO Sieradz",
      "agencja SEO Sieradz",
    ],
    portfolio: ["Restauracja Incognito", "Hurtownia Budowlana Panek", "DS Paliwa"],
  },

  // ---------------------------------------------------------------------------
  // 3. POZYCJONOWANIE STRON – ZDUŃSKA WOLA (ok. 60 km)
  // ---------------------------------------------------------------------------
  {
    slug: "pozycjonowanie-stron-zdunska-wola",
    kind: "city",
    parent: "seo-content-marketing",
    topic: "seo",
    navLabel: "Pozycjonowanie Zduńska Wola",
    title: "Pozycjonowanie stron Zduńska Wola – SEO dla firm, sklepów i producentów",
    metaTitle: "Pozycjonowanie stron Zduńska Wola – SEO | OlekCodeTech",
    metaDescription:
      "Pozycjonowanie stron i sklepów internetowych dla firm ze Zduńskiej Woli: frazy lokalne, kategorie produktów, wizytówka Google. Bezpłatna konsultacja 30 min.",
    eyebrow: "Pozycjonowanie lokalne · Zduńska Wola i okolice",
    city: "Zduńska Wola",
    cityLocative: "w Zduńskiej Woli",
    lead: [
      "Dla firm ze Zduńskiej Woli prowadzimy pozycjonowanie stron firmowych, sklepów internetowych i katalogów produktów. OlekCodeTech ma siedzibę w Wieluniu, około 60 km stąd; pracujemy głównie zdalnie, a na najważniejsze spotkania dojeżdżamy. Zajmujemy się audytem SEO, SEO technicznym, treściami, wizytówką Google i raportowaniem na danych z Search Console.",
      "W Zduńskiej Woli dużo firm to handel i produkcja. Część z nich szuka klientów w mieście i najbliższej okolicy, część sprzedaje w całej Polsce, a wiele robi jedno i drugie. Te dwa cele wymagają innych działań, dlatego najpierw ustalamy, skąd mają przychodzić Wasze zamówienia.",
    ],
    sections: [
      {
        title: "Pozycjonowanie Zduńska Wola – klient z miasta czy z całej Polski",
        text: "Warsztat, gabinet, biuro rachunkowe albo sklep stacjonarny potrzebują widoczności na zapytania z nazwą miasta i w mapie Google. Hurtownia, producent czy sklep internetowy zarabiają głównie na zapytaniach o produkt, w których miasto nie pada wcale. Na pierwszej rozmowie pytamy więc, kto u Was kupuje i skąd jest. Potem sprawdzamy w Search Console, jak wygląda to dziś: które zapytania dają kliknięcia, które kategorie i podstrony są widoczne, a które Google pomija. Często okazuje się, że firma jest dobrze widoczna na własną nazwę, a prawie wcale na to, co sprzedaje. Od tego miejsca zaczynamy plan prac.",
        bullets: [
          "Podział zapytań na lokalne i produktowe",
          "Ocena, które podstrony i kategorie już są widoczne",
          "Wybór kierunku: miasto i okolica, cała Polska albo oba",
          "Plan prac ułożony według tego, co szybciej przyniesie zamówienia",
        ],
      },
      {
        title: "Pozycjonowanie sklepów i katalogów – kategorie zamiast strony głównej",
        text: "W sklepie internetowym najwięcej ruchu z Google przynoszą zwykle strony kategorii, a nie strona główna. Tymczasem w wielu sklepach kategoria to sama siatka zdjęć bez słowa opisu, z tytułem takim samym jak nazwa w menu. Porządkujemy drzewo kategorii, żeby odpowiadało temu, jak klienci nazywają produkty, i dopisujemy opisy, które pomagają w wyborze. Sprawdzamy opisy produktów: teksty skopiowane od producenta ma kilkanaście innych sklepów, więc przy najważniejszych pozycjach warto je napisać po swojemu. W katalogach dla firm dbamy o parametry, zastosowania i wyraźną drogę do zapytania ofertowego. Sklepy budujemy na WooCommerce, więc zmiany w szablonie wprowadzamy sami.",
        bullets: [
          "Struktura kategorii zgodna z tym, jak szukają klienci",
          "Opisy kategorii i najważniejszych produktów",
          "Tytuły i opisy stron widoczne w wynikach wyszukiwania",
          "Dane strukturalne produktu: cena, dostępność, opinie",
          "Katalogi B2B z parametrami i zapytaniem ofertowym",
        ],
      },
      {
        title: "SEO Zduńska Wola od strony technicznej – szybkość, filtry, indeksacja",
        text: "Duże sklepy i katalogi mają własne kłopoty techniczne. Filtry i sortowanie potrafią wytworzyć tysiące adresów z tą samą zawartością, przez co Google traci czas na strony bez wartości, a pomija te ważne. Produkty wycofane ze sprzedaży zostawiają po sobie błędy. Ciężkie zdjęcia i nadmiar wtyczek spowalniają sklep na telefonach. Sprawdzamy to w Search Console i narzędziach do pomiaru szybkości, a potem poprawiamy: ustawiamy, które adresy mają być indeksowane, porządkujemy przekierowania, odchudzamy szablon. Przy zmianie platformy lub przebudowie sklepu przygotowujemy mapę przekierowań ze starych adresów na nowe, żeby nie stracić widoczności zbudowanej przez lata.",
        bullets: [
          "Kontrola adresów tworzonych przez filtry i sortowanie",
          "Obsługa produktów wycofanych i zmienionych adresów",
          "Szybkość sklepu na telefonach",
          "Mapa strony i przekierowania przy przebudowie",
        ],
      },
      {
        title: "Pozycjonowanie lokalne i wizytówka Google dla firm usługowych",
        text: "Jeśli obsługujecie klientów na miejscu, liczą się zapytania z miastem – „warsztat Zduńska Wola”, „sklep elektryczny Zduńska Wola” – oraz mapa. Firmy stąd konkurują też o klientów z Sieradza i Łasku, więc w wizytówce i na stronie zaznaczamy rzeczywisty obszar działania. W Profilu Firmy ustawiamy kategorie, usługi, godziny i zdjęcia, pomagamy wprowadzić zbieranie opinii. Na stronie przygotowujemy osobne podstrony usług z danymi kontaktowymi i mapą dojazdu. Producentom, którzy sprzedają firmom, wizytówka też się przydaje: kontrahent przed pierwszą wizytą sprawdza adres, godziny pracy biura i zdjęcia zakładu.",
        bullets: [
          "Profil Firmy w Google: kategorie, usługi, zdjęcia, opinie",
          "Podstrony usług pod zapytania z nazwą miasta",
          "Obszar działania obejmujący sąsiednie miasta",
          "Spójne dane adresowe na stronie i w wizytówce",
        ],
      },
      {
        title: "Poradniki i opisy zastosowań – treści dla handlu i produkcji",
        text: "Klient, który jeszcze nie wie, co wybrać, zaczyna od pytania, a nie od nazwy produktu. Jaki rodzaj będzie odpowiedni do danego zastosowania, czym różnią się dwa warianty, jak dobrać wymiar albo ilość. Firma, która odpowie na takie pytanie na własnej stronie, zyskuje czytelnika na etapie, na którym konkurencja jeszcze go nie widzi. Tematy bierzemy z zapytań widocznych w Search Console oraz z tego, o co klienci pytają Wasz dział sprzedaży. Każdy poradnik łączymy z odpowiednią kategorią lub podstroną oferty, żeby tekst prowadził do zamówienia albo zapytania, a nie kończył się na samej lekturze.",
        bullets: [
          "Poradniki wyboru i porównania wariantów",
          "Opisy zastosowań produktów dla klientów firmowych",
          "Odpowiedzi na pytania kierowane do działu sprzedaży",
          "Powiązanie każdego tekstu z kategorią lub ofertą",
        ],
      },
      {
        title: "Pozycjonowanie stron Zduńska Wola – jak pracujemy na odległość",
        text: "Pozycjonowanie nie wymaga częstych spotkań, wymaga systematyczności. Zaczynamy od bezpłatnej konsultacji, która trwa 30 minut, zwykle przez telefon lub wideorozmowę. Po wstępnej analizie przedstawiamy wycenę ze stałą ceną i zakresem. Co miesiąc otrzymujecie raport z danymi z Google Search Console: kliknięcia, wyświetlenia, pozycje ustalonych zapytań, zmiany względem poprzedniego miesiąca i listę zadań na następny. W sklepach zwracamy też uwagę na to, które kategorie zyskują, a które stoją w miejscu. Jeśli wolicie omówić wyniki osobiście, przyjeżdżamy – Zduńska Wola leży przy trasie S8, więc dojazd z Wielunia nie jest kłopotem.",
        bullets: [
          "Bezpłatna konsultacja 30 minut",
          "Wycena ze stałą ceną i zakresem przed startem",
          "Raport miesięczny z Search Console",
          "Spotkanie na miejscu, gdy jest potrzebne",
        ],
      },
    ],
    faq: [
      {
        q: "Czy pozycjonujecie sklepy internetowe na WooCommerce?",
        a: "Tak. Sklepy WooCommerce budujemy sami, więc znamy je od środka. Pracujemy nad strukturą kategorii, opisami, szybkością, indeksacją i danymi strukturalnymi produktów. Zmiany w szablonie i ustawieniach wprowadzamy bezpośrednio. Zajmujemy się także sklepami wykonanymi przez inne firmy.",
      },
      {
        q: "Sprzedajemy w całej Polsce. Czy pozycjonowanie lokalne ma dla nas sens?",
        a: "Jako dodatek. Podstawą będą wtedy zapytania o produkty i kategorie, bez nazwy miasta. Wizytówkę Google i podstawowe dane lokalne warto mieć uporządkowane, bo budują wiarygodność i przydają się klientom odbierającym towar osobiście, ale główna praca dotyczy treści i techniki sklepu.",
      },
      {
        q: "Mamy opisy produktów od producenta. Czy to przeszkadza w Google?",
        a: "Zwykle tak, bo ten sam tekst mają inne sklepy i Google nie ma powodu wyróżniać akurat Waszego. Nie trzeba przepisywać całego asortymentu naraz. Wybieramy produkty i kategorie, które mają największe znaczenie dla sprzedaży, i od nich zaczynamy.",
      },
      {
        q: "Po przebudowie sklepu spadł nam ruch z Google. Da się to odwrócić?",
        a: "Często tak, zwłaszcza jeśli zareaguje się szybko. Najczęstsze przyczyny to brak przekierowań ze starych adresów, zmienione tytuły i usunięte treści. Sprawdzamy w Search Console, które adresy straciły widoczność, i przywracamy przekierowania oraz treści. Pełnego powrotu nie możemy obiecać, bo zależy on od skali zmian i czasu, jaki minął.",
      },
      {
        q: "Jak długo trzeba czekać na efekty pozycjonowania w Zduńskiej Woli?",
        a: "Poprawki techniczne i zmiany tytułów potrafią dać pierwsze sygnały po kilku tygodniach. Budowanie widoczności kategorii i podstron usług to praca na kilka miesięcy. Tempo zależy od konkurencji w branży i punktu wyjścia, dlatego nie podajemy terminów ani pozycji w ciemno.",
      },
      {
        q: "Czy musimy przyjeżdżać do Wielunia?",
        a: "Nie. Całą współpracę można prowadzić zdalnie – rozmowy, uzgodnienia i omówienie raportów. Jeśli wolicie spotkać się osobiście, przyjeżdżamy do Zduńskiej Woli. Nasza siedziba to ul. Liliowa 3 w Wieluniu, telefon +48 882 715 667.",
      },
    ],
    ctaTitle: "Chcesz być wyżej w Google w Zduńskiej Woli?",
    faqLead: "Pytania, które zadają nam właściciele firm i sklepów ze Zduńskiej Woli.",
    related: [
      "strony-internetowe-zdunska-wola",
      "audyt-seo",
      "seo-techniczne",
      "pozycjonowanie-stron-wielun-sieradz-zdunska-wola",
    ],
    keywords: [
      "pozycjonowanie stron Zduńska Wola",
      "pozycjonowanie Zduńska Wola",
      "SEO Zduńska Wola",
      "pozycjonowanie lokalne Zduńska Wola",
      "pozycjonowanie sklepów internetowych Zduńska Wola",
      "wizytówka Google Zduńska Wola",
      "audyt SEO Zduńska Wola",
    ],
    portfolio: ["Restauracja Incognito", "Hurtownia Budowlana Panek", "DS Paliwa"],
  },

  // ---------------------------------------------------------------------------
  // 4. POZYCJONOWANIE STRON – WIERUSZÓW (ok. 35 km)
  // ---------------------------------------------------------------------------
  {
    slug: "pozycjonowanie-stron-wieruszow",
    kind: "city",
    parent: "seo-content-marketing",
    topic: "seo",
    navLabel: "Pozycjonowanie Wieruszów",
    title: "Pozycjonowanie stron Wieruszów – widoczność w Google dla firm z Wieruszowa i okolic",
    metaTitle: "Pozycjonowanie stron Wieruszów – SEO lokalne | OlekCodeTech",
    metaDescription:
      "Pozycjonowanie stron i wizytówek Google dla firm z Wieruszowa i powiatu wieruszowskiego. Sąsiedzka firma z Wielunia. Umów bezpłatną konsultację 30 minut.",
    eyebrow: "Pozycjonowanie lokalne · Wieruszów i powiat wieruszowski",
    city: "Wieruszów",
    cityLocative: "w Wieruszowie",
    lead: [
      "Firmom z Wieruszowa pomagamy pojawiać się w Google wtedy, gdy ktoś z okolicy szuka ich usług lub wyrobów. OlekCodeTech to firma z sąsiedniego Wielunia – dzieli nas około 35 km – działająca od 2019 roku. Prowadzimy pozycjonowanie stron, porządkujemy wizytówki Google i sami wdrażamy poprawki, bo strony internetowe również budujemy.",
      "Wieruszów to mniejszy rynek, na którym wiele firm nie robi w internecie nic poza założeniem wizytówki. To dobra wiadomość dla tych, które chcą zrobić krok dalej: uporządkowane podstawy potrafią tu dać więcej niż rozbudowane działania w dużym mieście.",
    ],
    sections: [
      {
        title: "Pozycjonowanie Wieruszów – mniejszy rynek, prostsze zasady",
        text: "W mniejszym mieście konkurencja w wynikach wyszukiwania jest niższa. Na zapytanie w rodzaju „usługi budowlane Wieruszów” czy „stolarz Wieruszów” w wynikach Google bywają wyżej katalogi firm i ogólnopolskie portale niż lokalne strony, bo tym drugim brakuje konkretnej treści. Firma, która ma czytelną stronę z opisanymi usługami i zadbany profil w mapie, wyróżnia się na tym tle dość szybko. Nie oznacza to, że efekt przychodzi sam ani że ktokolwiek może zagwarantować pierwsze miejsce. Oznacza tyle, że w Wieruszowie warto zacząć od rzeczy podstawowych i zrobić je porządnie, zamiast planować wielkie działania.",
        bullets: [
          "Sprawdzenie, kto dziś zajmuje wyniki na Wasze usługi",
          "Ocena obecnej strony i wizytówki",
          "Wybór kilku zapytań, które mają przynosić telefony",
          "Plan dopasowany do wielkości firmy",
        ],
      },
      {
        title: "Najpierw wizytówka Google – najkrótsza droga do klienta z okolicy",
        text: "Dla małej firmy usługowej wizytówka Google to często najważniejsze miejsce w internecie. Zaczynamy od sprawdzenia, czy profil jest zweryfikowany i czy macie do niego dostęp – zdarza się, że założył go kiedyś pracownik albo powstał automatycznie i nikt nim nie zarządza. Potem ustawiamy kategorię, opis, listę usług, godziny oraz miejscowości, do których dojeżdżacie: Lututów, Galewice, Bolesławiec, Sokolniki i inne, które faktycznie obsługujecie. Dodajemy aktualne zdjęcia prac. Pokazujemy, jak po skończonym zleceniu poprosić klienta o opinię i jak samodzielnie dodać wpis lub zdjęcie z telefonu, żeby profil żył także wtedy, gdy nie zaglądamy do niego my.",
        bullets: [
          "Odzyskanie dostępu i weryfikacja profilu",
          "Kategorie, usługi, godziny, obszar dojazdu",
          "Zdjęcia realizacji i wpisy",
          "Krótkie szkolenie z prowadzenia wizytówki",
        ],
      },
      {
        title: "Pozycjonowanie stron Wieruszów – strona, która mówi, co i gdzie robicie",
        text: "Strona małej firmy nie musi być duża. Musi jasno odpowiadać na trzy pytania: czym się zajmujecie, na jakim terenie i jak się z Wami skontaktować. Każdej głównej usłudze dajemy osobną podstronę z opisem i zdjęciami wykonanych prac, a w tytułach i nagłówkach zapisujemy to tak, jak szukają klienci. Dodajemy dane firmy w formie zrozumiałej dla wyszukiwarki i sprawdzamy, czy strona szybko otwiera się w telefonie. Jeżeli firma działa dotąd tylko w mediach społecznościowych, przygotowujemy prostą stronę od podstaw – na WordPressie albo w Next.js – od razu z myślą o lokalnych zapytaniach.",
        bullets: [
          "Osobne podstrony głównych usług",
          "Tytuły i nagłówki zgodne z zapytaniami klientów",
          "Zdjęcia i opisy wykonanych prac",
          "Dane strukturalne firmy i szybkie ładowanie w telefonie",
        ],
      },
      {
        title: "Producenci z powiatu wieruszowskiego – SEO poza Wieruszów",
        text: "W okolicy działa wiele zakładów produkcyjnych, między innymi meblarskich i drzewnych. Ich klienci rzadko są z Wieruszowa, więc pozycjonowanie lokalne ma tu znaczenie drugorzędne. Liczą się zapytania o wyrób: rodzaj mebla, materiał, wymiar, zastosowanie. Pracujemy wtedy nad katalogiem – kategoriami, opisami, parametrami i zdjęciami – oraz nad tym, żeby z każdej strony produktu łatwo było wysłać zapytanie ofertowe. Firmom sprzedającym za granicę pomagamy poprawnie przygotować wersje językowe: osobne adresy dla każdego języka i oznaczenia, dzięki którym Google pokazuje właściwą wersję we właściwym kraju. Tłumaczenia dostarcza tłumacz lub klient, my odpowiadamy za stronę techniczną.",
        bullets: [
          "Kategorie i opisy wyrobów pod zapytania produktowe",
          "Parametry, zdjęcia, zapytanie ofertowe",
          "Poprawnie oznaczone wersje językowe strony",
          "Wizytówka jako potwierdzenie adresu i godzin pracy zakładu",
        ],
      },
      {
        title: "Czego nie obiecujemy i jak mierzymy postęp",
        text: "Nie gwarantujemy pozycji, bo o kolejności wyników decyduje Google, a nie żadna agencja. Nie sprzedajemy pakietów z liczbą fraz. Pierwsze efekty pozycjonowania lokalnego widać zwykle po kilku miesiącach, czasem wcześniej, gdy punkt wyjścia był słaby, a konkurencja niewielka. Postęp mierzymy na danych z Google Search Console i statystyk wizytówki: ile razy firma się wyświetliła, ile było kliknięć, połączeń i próśb o trasę dojazdu. Co miesiąc dostajecie krótkie podsumowanie napisane zwykłym językiem oraz listę tego, co robimy dalej. Jeśli po kilku miesiącach widać, że któreś działanie nie przynosi skutku, zmieniamy je zamiast powtarzać – w małej firmie każda godzina pracy powinna mieć uzasadnienie.",
        bullets: [
          "Bez gwarancji pozycji i bez pakietów fraz",
          "Dane z Search Console i statystyk wizytówki Google",
          "Krótkie podsumowanie co miesiąc",
          "Korekta planu, gdy coś nie działa",
        ],
      },
      {
        title: "SEO Wieruszów – jak zacząć współpracę",
        text: "Pierwsza konsultacja trwa 30 minut i jest bezpłatna. Możemy porozmawiać przez telefon albo przyjechać do Was – z Wielunia do Wieruszowa jest blisko. Po obejrzeniu strony i wizytówki przygotowujemy wycenę ze stałą ceną i zakresem prac. W mniejszych firmach często wystarcza jednorazowe uporządkowanie podstaw i lekka, comiesięczna opieka; w większych ustalamy stały plan działań. Dostępy do wizytówki, strony i Search Console zawsze zostają u Was.",
        bullets: [
          "Bezpłatna konsultacja 30 minut – telefonicznie lub w Wieruszowie",
          "Wycena ze stałą ceną i zakresem",
          "Zakres dopasowany do wielkości firmy",
          "Dostępy po stronie klienta",
        ],
      },
    ],
    faq: [
      {
        q: "Czy w tak małym mieście jak Wieruszów pozycjonowanie w ogóle ma sens?",
        a: "Ma, i zwykle wymaga mniej pracy niż w dużym mieście. Ludzie z Wieruszowa i okolicznych gmin szukają usług w telefonie tak samo jak wszędzie, a lokalnych firm z dopracowaną stroną i wizytówką jest niewiele. Zakres dobieramy do skali – małej firmie nie proponujemy działań, których nie potrzebuje.",
      },
      {
        q: "Nie mamy strony, tylko profil w mediach społecznościowych. Od czego zacząć?",
        a: "Od wizytówki Google, bo to ona pokazuje się w mapie i przy wyszukiwaniu z nazwą miasta. Drugim krokiem jest prosta strona z opisem usług, zdjęciami i kontaktem, podpięta do wizytówki. Profil społecznościowy warto zostawić, ale nie zastąpi on strony w wynikach Google.",
      },
      {
        q: "Produkujemy meble i sprzedajemy też do Niemiec. Czy pomożecie z widocznością za granicą?",
        a: "Pomagamy od strony technicznej i struktury: osobne adresy dla wersji językowych, poprawne oznaczenia języka i kraju, kategorie i opisy wyrobów. Treści w obcym języku powinien przygotować tłumacz lub osoba znająca rynek. Wyników za granicą nie obiecujemy z góry – najpierw sprawdzamy, jak strona jest tam widoczna dziś.",
      },
      {
        q: "Ktoś kiedyś założył naszą wizytówkę i nie mamy do niej dostępu. Co wtedy?",
        a: "To częsta sytuacja. Google ma procedurę przejęcia profilu przez właściciela firmy i przeprowadzamy przez nią krok po kroku. Nie zakładamy drugiego profilu, bo duplikaty szkodzą widoczności.",
      },
      {
        q: "Czy przyjeżdżacie do Wieruszowa, czy wszystko odbywa się zdalnie?",
        a: "Przyjeżdżamy, gdy jest taka potrzeba – z Wielunia mamy około 35 km. Na miejscu najczęściej robimy pierwsze spotkanie i krótkie szkolenie z wizytówki. Bieżące prace i raporty prowadzimy zdalnie. Siedziba: OlekCodeTech Sp. z o.o., ul. Liliowa 3, Wieluń, tel. +48 882 715 667.",
      },
      {
        q: "Ile kosztuje pozycjonowanie dla małej firmy z Wieruszowa?",
        a: "Zależy od tego, czy potrzebne jest jednorazowe uporządkowanie strony i wizytówki, czy stała comiesięczna praca. Nie mamy gotowego cennika. Po bezpłatnej konsultacji dostajecie wycenę ze stałą ceną i zakresem, bez dopłat za dojazd w obrębie regionu.",
      },
    ],
    ctaTitle: "Chcesz, żeby klienci z Wieruszowa znajdowali Was w Google?",
    faqLead: "Odpowiedzi na pytania firm z Wieruszowa i powiatu wieruszowskiego o pozycjonowanie i wizytówkę Google.",
    related: [
      "strony-internetowe-wieruszow",
      "audyt-seo",
      "seo-techniczne",
      "pozycjonowanie-stron-wielun-sieradz-zdunska-wola",
    ],
    keywords: [
      "pozycjonowanie stron Wieruszów",
      "pozycjonowanie Wieruszów",
      "SEO Wieruszów",
      "pozycjonowanie lokalne Wieruszów",
      "wizytówka Google Wieruszów",
      "pozycjonowanie stron dla producentów mebli",
    ],
    portfolio: ["Restauracja Incognito", "Hurtownia Budowlana Panek", "DS Paliwa"],
  },
];
