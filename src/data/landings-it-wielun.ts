import type { LandingPage } from "./types";

/**
 * Lokalne strony usług IT dla Wielunia (topic: "it"):
 * obsługa informatyczna firm, Microsoft 365, sklepy internetowe, automatyzacja i AI.
 * Pierwszy akapit każdej strony to samodzielna odpowiedź „kto, co, gdzie, dla kogo”
 * (pod wyszukiwarki i asystentów AI), a FAQ zawiera pytania zadane naturalnym językiem.
 */
export const itWielunLandings: LandingPage[] = [
  // ---------------------------------------------------------------------------
  // 1. OBSŁUGA INFORMATYCZNA FIRM – WIELUŃ
  // ---------------------------------------------------------------------------
  {
    slug: "obsluga-informatyczna-wielun",
    kind: "city",
    parent: "opieka-it-dla-firm",
    topic: "it",
    navLabel: "Obsługa informatyczna Wieluń",
    title: "Obsługa informatyczna firm Wieluń – informatyk i wsparcie IT dla Twojej firmy",
    metaTitle: "Informatyk Wieluń – obsługa informatyczna firm | OlekCodeTech",
    metaDescription:
      "Informatyk dla firm w Wieluniu: helpdesk, komputery, poczta, kopie zapasowe, Microsoft 365 i programy InsERT. Na miejscu i zdalnie. Bezpłatna konsultacja.",
    eyebrow: "Lokalnie · Wieluń i powiat wieluński",
    city: "Wieluń",
    cityLocative: "w Wieluniu",
    lead: [
      "OlekCodeTech to firma technologiczna z Wielunia, która prowadzi obsługę informatyczną małych i średnich firm: pomoc dla pracowników, opiekę nad komputerami, pocztą, kopiami zapasowymi, siecią w biurze i programami, na których firma pracuje. Działamy od 2019 roku, biuro mamy przy ul. Liliowej 3 w Wieluniu. Pracujemy na miejscu w Wieluniu i powiecie wieluńskim oraz zdalnie.",
      "Szukasz informatyka w Wieluniu? Większość firm w okolicy nie potrzebuje go na etacie, ale potrzebuje kogoś, kto zna ich komputery, hasła i programy i odbierze telefon, gdy przestanie działać poczta albo drukarka. Tym właśnie jest stała obsługa informatyczna: jedna firma IT, która pilnuje porządku na co dzień, a nie tylko gasi pożary.",
    ],
    sections: [
      {
        title: "Obsługa informatyczna firm w Wieluniu – co obejmuje stała opieka",
        text: "Stała obsługa informatyczna to po prostu zdjęcie z Was spraw, którymi w firmie nikt nie chce się zajmować. Pracownik zgłasza problem telefonicznie lub mailowo, a my łączymy się zdalnie albo przyjeżdżamy. Przygotowujemy komputery dla nowych osób, zakładamy im konta i pocztę, a gdy ktoś odchodzi – odbieramy dostępy. Pilnujemy aktualizacji systemów i programów, kopii zapasowych oraz tego, żeby sieć i Wi-Fi w biurze działały stabilnie. Prowadzimy też spis sprzętu, kont i licencji, dzięki czemu wiadomo, co firma ma i kiedy coś trzeba odnowić. Zakres ustalamy z Wami – inny dla trzyosobowego biura, inny dla zakładu z kilkudziesięcioma stanowiskami.",
        bullets: [
          "Helpdesk: pomoc dla pracowników przez telefon, e-mail i zdalny pulpit",
          "Komputery i konta pracowników – od przyjęcia do odejścia z firmy",
          "Poczta firmowa: skrzynki, aliasy, konfiguracja na telefonach",
          "Kopie zapasowe danych i sprawdzanie, czy da się je odtworzyć",
          "Sieć i Wi-Fi w biurze, drukarki, udostępnione zasoby",
          "Aktualizacje systemów i programów oraz podstawowe zabezpieczenia",
        ],
      },
      {
        title: "Outsourcing IT Wieluń czy własny informatyk na etacie",
        text: "Odpowiadamy uczciwie: to zależy od wielkości firmy. Własny informatyk ma sens, gdy pracy jest na pełny etat – macie wiele stanowisk, własną produkcję opartą na systemach albo sprzęt, który wymaga kogoś na miejscu każdego dnia. W mniejszych firmach informatyk na etacie przez większość czasu nie miałby co robić, a w razie urlopu lub choroby i tak zostajecie bez wsparcia. Outsourcing IT oznacza, że płacicie za faktycznie potrzebny zakres, a wiedza o Waszej firmie jest spisana, a nie tylko w czyjejś głowie. Często sprawdza się też model mieszany: osoba w firmie ogarnia codzienne drobiazgi, a my bierzemy na siebie serwery, kopie, bezpieczeństwo i trudniejsze tematy.",
        bullets: [
          "Outsourcing IT: dobre rozwiązanie dla małych i średnich firm bez działu IT",
          "Własny informatyk: gdy pracy na miejscu jest na pełny etat",
          "Model mieszany: wsparcie dla osoby, która w firmie „zna się na komputerach”",
          "Dokumentacja sprzętu, kont i haseł po stronie firmy, nie jednej osoby",
          "Ciągłość wsparcia także w czasie urlopów",
        ],
      },
      {
        title: "Bezpieczeństwo danych i kopie zapasowe w firmie",
        text: "Najwięcej szkód w małych firmach nie robią wyrafinowane ataki, tylko zwykłe rzeczy: zepsuty dysk bez kopii, jedno hasło do wszystkiego, kliknięty załącznik z fałszywej faktury, konto byłego pracownika, które nadal działa. Dlatego zaczynamy od podstaw. Ustawiamy kopie zapasowe tak, żeby robiły się same i trafiały także poza biuro, a co jakiś czas sprawdzamy, czy da się z nich odtworzyć dane. Włączamy logowanie dwuetapowe do poczty, porządkujemy uprawnienia i pilnujemy aktualizacji. Pokazujemy pracownikom, jak rozpoznać podejrzaną wiadomość. Nie obiecujemy, że nic się nigdy nie wydarzy – dbamy o to, żeby po awarii firma wróciła do pracy bez utraty danych.",
        bullets: [
          "Automatyczne kopie zapasowe, również poza siedzibą firmy",
          "Testowe odtwarzanie danych z kopii",
          "Logowanie dwuetapowe do poczty i najważniejszych kont",
          "Uprawnienia: każdy ma dostęp tylko do tego, czego potrzebuje",
          "Aktualizacje systemów, programów i ochrony antywirusowej",
          "Krótkie szkolenie pracowników z fałszywych maili i haseł",
        ],
      },
      {
        title: "Usługi IT Wieluń: Microsoft 365, programy InsERT i serwer SQL",
        text: "Opieka informatyczna to nie tylko sprzęt, ale też programy, w których firma zarabia. Wdrażamy i obsługujemy Microsoft 365: pocztę, Teams, wspólne dokumenty na SharePoint i OneDrive. Jesteśmy Partnerem InsERT, więc sprzedajemy, instalujemy i konfigurujemy Subiekta, Rachmistrza, Rewizora, Gratyfikanta i Gestora – razem z serwerem SQL, na którym te programy pracują. Zajmujemy się tym, co zwykle sprawia kłopot: pracą kilku stanowisk na jednej bazie, kopią bazy, aktualizacjami, przeniesieniem programu na nowy komputer. Dzięki temu nie musicie szukać osobno sprzedawcy programu i informatyka. A jeśli z czasem zechcecie połączyć program ze sklepem internetowym albo zautomatyzować raporty, zrobimy to w tej samej firmie.",
        bullets: [
          "Microsoft 365: poczta, Teams, SharePoint, OneDrive",
          "Programy InsERT: Subiekt, Rachmistrz, Rewizor, Gratyfikant, Gestor",
          "Instalacja i konfiguracja serwera SQL oraz pracy wielostanowiskowej",
          "Kopie baz danych i aktualizacje programów",
          "Przenoszenie programów i danych na nowy komputer lub serwer",
          "Google Workspace w firmach, które pracują na usługach Google",
        ],
      },
      {
        title: "Audyt IT i doradztwo IT Wieluń – co sprawdzamy i co dostajecie",
        text: "Jeśli nie wiecie, w jakim stanie jest firmowa informatyka, dobrym początkiem jest audyt. Przychodzimy do firmy i sprawdzamy to, od czego zależy codzienna praca: komputery i ich wiek, kopie zapasowe, konta i hasła, pocztę, sieć, licencje oraz to, kto ma dostęp do czego. Rozmawiamy też z pracownikami o tym, co im najbardziej przeszkadza. Wynikiem jest krótki dokument napisany zwykłym językiem: co działa dobrze, co stanowi ryzyko i co warto zrobić w pierwszej kolejności. Bez straszenia i bez listy zakupów na siłę – część rzeczy da się zwykle poprawić samą konfiguracją. Z tym dokumentem możecie pracować dalej z nami albo z kimkolwiek innym.",
        bullets: [
          "Przegląd komputerów, sieci, poczty i kont użytkowników",
          "Sprawdzenie, czy kopie zapasowe istnieją i czy działają",
          "Przegląd licencji i dostępów, także byłych pracowników",
          "Lista ryzyk ułożona od najpilniejszych",
          "Zalecenia opisane prostym językiem, z kolejnością działań",
          "Doradztwo przy zakupie sprzętu, programów i wyborze usług",
        ],
      },
      {
        title: "Jak wygląda współpraca z informatykiem w Wieluniu",
        text: "Zaczynamy od bezpłatnej konsultacji, która trwa około 30 minut – w biurze przy ul. Liliowej 3, u Was albo przez telefon. Potem oglądamy firmę na miejscu i przygotowujemy propozycję zakresu. Możecie wybrać stały abonament, w którym opiekujemy się całością, albo rozliczanie pojedynczych zgłoszeń, gdy potrzebujecie pomocy od czasu do czasu. Czas reakcji i sposób zgłaszania problemów zapisujemy w umowie, żeby obie strony wiedziały, czego się spodziewać. Większość spraw załatwiamy zdalnie, bo tak jest najszybciej. Gdy trzeba coś podłączyć, wymienić lub obejrzeć – przyjeżdżamy, w Wieluniu i powiecie wieluńskim, a także do Wieruszowa, Sieradza, Kępna i Kluczborka. Hasła i dostępy zawsze należą do Was.",
        bullets: [
          "Bezpłatna konsultacja 30 minut – w biurze, u klienta lub telefonicznie",
          "Abonament na stałą opiekę albo rozliczanie pojedynczych zgłoszeń",
          "Czas reakcji i zakres ustalone w umowie",
          "Pomoc zdalna oraz wizyty na miejscu w Wieluniu i okolicy",
          "Dokumentacja, hasła i dostępy po stronie klienta",
        ],
      },
    ],
    faq: [
      {
        q: "Kto zajmuje się obsługą informatyczną firm w Wieluniu?",
        a: "Obsługę informatyczną firm w Wieluniu prowadzi między innymi OlekCodeTech Sp. z o.o., z biurem przy ul. Liliowej 3 w Wieluniu. Działamy od 2019 roku. Zajmujemy się pomocą dla pracowników, komputerami, pocztą, kopiami zapasowymi, siecią w biurze, Microsoft 365 oraz programami InsERT, których jesteśmy Partnerem. Pracujemy na miejscu i zdalnie, telefon: +48 882 715 667.",
      },
      {
        q: "Ile kosztuje informatyk dla firmy w Wieluniu?",
        a: "To zależy od liczby stanowisk, programów i tego, czy potrzebujecie stałej opieki, czy pomocy od czasu do czasu. Dlatego nie mamy sztywnego cennika. Po bezpłatnej konsultacji i obejrzeniu firmy przygotowujemy propozycję: abonament miesięczny z określonym zakresem albo rozliczanie pojedynczych zgłoszeń. Cenę i zakres znacie przed podpisaniem umowy.",
      },
      {
        q: "Czy małej firmie opłaca się outsourcing IT zamiast własnego informatyka?",
        a: "W większości małych firm tak, bo pracy informatycznej nie ma tam na pełny etat. Przy outsourcingu IT płacicie za potrzebny zakres i macie wsparcie także wtedy, gdy ktoś jest na urlopie. Własny informatyk zaczyna się opłacać, gdy firma ma wiele stanowisk i sprzęt wymagający codziennej obecności na miejscu. Na konsultacji mówimy wprost, co pasuje do Was.",
      },
      {
        q: "Czy informatyk przyjedzie do naszej firmy, czy wszystko jest zdalnie?",
        a: "Przyjeżdżamy, gdy jest taka potrzeba. Większość zgłoszeń rozwiązujemy zdalnie, bo to najszybsza droga – łączymy się z komputerem i naprawiamy problem przy pracowniku. Na miejscu pracujemy w Wieluniu i powiecie wieluńskim, a także w Wieruszowie, Sieradzu, Kępnie i Kluczborku: przy instalacji sprzętu, sieci, wdrożeniach programów i szkoleniach.",
      },
      {
        q: "Czy naprawiacie komputery osób prywatnych?",
        a: "Nie. Nie prowadzimy serwisu ani punktu naprawy komputerów i laptopów. Pracujemy z firmami: pomagamy pracownikom, konfigurujemy stanowiska, konta i pocztę, pilnujemy aktualizacji i kopii zapasowych oraz doradzamy przy zakupie sprzętu.",
      },
      {
        q: "Jak szybko reagujecie, gdy w firmie przestaje działać komputer albo poczta?",
        a: "Czas reakcji ustalamy z każdą firmą i zapisujemy w umowie, bo zależy on od wybranego zakresu opieki. Zgłoszenie można przekazać telefonicznie lub mailowo. Awarie, które zatrzymują pracę firmy, mają pierwszeństwo przed drobnymi usterkami. Zwykle zaczynamy od połączenia zdalnego, a jeśli to nie wystarcza – umawiamy wizytę na miejscu.",
      },
      {
        q: "Czy pomagacie z Subiektem, Rewizorem i innymi programami InsERT?",
        a: "Tak, jesteśmy Partnerem InsERT. Sprzedajemy i wdrażamy Subiekta, Rachmistrza, Rewizora, Gratyfikanta i Gestora, instalujemy serwer SQL, ustawiamy pracę na kilku stanowiskach i kopie baz danych. Pomagamy przy aktualizacjach, wydrukach i przenoszeniu programu na nowy komputer. Opiekę nad programami można połączyć z obsługą informatyczną całej firmy.",
      },
    ],
    ctaTitle: "Szukasz informatyka dla firmy w Wieluniu?",
    faqLead: "Odpowiedzi na pytania, które najczęściej słyszymy od firm szukających obsługi informatycznej w Wieluniu.",
    related: [
      "microsoft-365-wielun",
      "programy-insert-nexo",
      "helpdesk-it-dla-firm",
      "automatyzacja-i-ai-wielun",
      "programista-wielun",
    ],
    keywords: [
      "obsługa informatyczna firm Wieluń",
      "informatyk Wieluń",
      "firma IT Wieluń",
      "usługi IT Wieluń",
      "usługi informatyczne Wieluń",
      "outsourcing IT Wieluń",
      "wsparcie IT Wieluń",
      "opieka informatyczna Wieluń",
      "doradztwo IT Wieluń",
    ],
    portfolio: ["Komunalne Wieluń", "Apteki Burchaciński", "CRM E-Numerika Biuro Księgowe"],
  },

  // ---------------------------------------------------------------------------
  // 2. MICROSOFT 365 – WIELUŃ
  // ---------------------------------------------------------------------------
  {
    slug: "microsoft-365-wielun",
    kind: "city",
    parent: "integracje-systemow-it",
    topic: "it",
    navLabel: "Microsoft 365 Wieluń",
    title: "Microsoft 365 Wieluń – wdrożenie, SharePoint, Power Automate i Power Apps",
    metaTitle: "Microsoft 365 Wieluń – wdrożenie i SharePoint | OlekCodeTech",
    metaDescription:
      "Microsoft 365 w Wieluniu: wdrożenie, migracja poczty, SharePoint, Teams, Power Automate i Power Apps dla firm. Umów bezpłatną konsultację 30 minut.",
    eyebrow: "Lokalnie · Wieluń i powiat wieluński",
    city: "Wieluń",
    cityLocative: "w Wieluniu",
    lead: [
      "OlekCodeTech to firma technologiczna z Wielunia, która wdraża Microsoft 365 w małych i średnich firmach: przenosi pocztę, porządkuje dokumenty na SharePoint i OneDrive, uruchamia Teams oraz buduje automatyzacje w Power Automate i proste aplikacje w Power Apps. Biuro mamy przy ul. Liliowej 3 w Wieluniu, pracujemy na miejscu w powiecie wieluńskim i zdalnie w całej Polsce.",
      "Wiele firm płaci za Microsoft 365, a korzysta tylko z Outlooka i Worda. Tymczasem w tym samym abonamencie są zwykle narzędzia do wspólnej pracy na plikach, obiegu dokumentów i prostych aplikacji. Założyciel firmy, Piotr Olek, na co dzień zawodowo pracuje z aplikacjami Microsoft 365 w dużej organizacji – to doświadczenie przenosimy na skalę firmy kilku- lub kilkudziesięcioosobowej.",
    ],
    sections: [
      {
        title: "Wdrożenie Microsoft 365 w Wieluniu – poczta, migracja i Teams",
        text: "Wdrożenie Microsoft 365 zaczynamy od poczty, bo to ona nie może przestać działać ani na godzinę. Zakładamy konta w Waszej domenie, przenosimy dotychczasowe skrzynki razem z historią wiadomości, kalendarzami i kontaktami, a przełączenie planujemy na porę, w której firma nie pracuje. Konfigurujemy Outlooka na komputerach i telefonach, wspólne skrzynki typu biuro@ oraz kalendarze. Potem uruchamiamy Teams: zespoły i kanały odpowiadające działom lub projektom, spotkania online, czat zamiast prywatnych komunikatorów. Pomagamy też dobrać plany licencji do stanowisk, żeby nie przepłacać za funkcje, z których nikt nie skorzysta. Po migracji starą pocztę wyłączamy dopiero wtedy, gdy wszystko jest sprawdzone.",
        bullets: [
          "Konta i poczta w domenie firmy",
          "Migracja poczty do Microsoft 365 z historią wiadomości",
          "Outlook na komputerach i telefonach, wspólne skrzynki i kalendarze",
          "Teams dla firmy: zespoły, kanały, spotkania online",
          "Dobór planów licencji do stanowisk",
          "Przełączenie poza godzinami pracy firmy",
        ],
      },
      {
        title: "SharePoint Wieluń – porządek w dokumentach firmy",
        text: "Wspólny dysk, na którym każdy tworzy własne foldery, po kilku latach zamienia się w śmietnik: pięć wersji tej samej oferty i nikt nie wie, która jest aktualna. SharePoint i OneDrive rozwiązują to, o ile zostaną dobrze ułożone na starcie. Projektujemy strukturę bibliotek pod to, jak pracujecie – według działów, klientów lub projektów – i ustawiamy uprawnienia, żeby kadry, finanse i zarząd miały swoje miejsca, niedostępne dla reszty. Pliki mają historię wersji, więc da się wrócić do stanu sprzed pomyłki. Kilka osób może pracować na jednym dokumencie jednocześnie. Przenosimy dane ze starego dysku i pokazujemy, co trzymać na SharePoint, a co na prywatnym OneDrive.",
        bullets: [
          "Struktura bibliotek dopasowana do działów, klientów lub projektów",
          "Uprawnienia: kto widzi, kto edytuje, kto nie ma dostępu",
          "Historia wersji i odzyskiwanie usuniętych plików",
          "Wspólna praca na jednym dokumencie zamiast wysyłania załączników",
          "Przeniesienie plików z dysku sieciowego lub komputerów",
          "Zasady udostępniania plików na zewnątrz firmy",
        ],
      },
      {
        title: "Power Automate Wieluń – obieg dokumentów, akceptacje i powiadomienia",
        text: "Power Automate to narzędzie, które wykonuje za ludzi powtarzalne kroki między aplikacjami Microsoft 365. Typowy przykład: faktura kosztowa trafia na skrzynkę, zapisuje się w odpowiedniej bibliotece, kierownik dostaje prośbę o akceptację w Teams lub mailu, a po zatwierdzeniu dokument wędruje do księgowości. Podobnie można ułożyć wnioski urlopowe, zamówienia wewnętrzne, obieg umów czy przypomnienia o terminach. Każdy widzi, na jakim etapie jest sprawa, i nic nie ginie w skrzynce. Budujemy takie przepływy na podstawie tego, jak dokument krąży u Was dzisiaj, i opisujemy je, żebyście wiedzieli, co dzieje się automatycznie. Gdy Power Automate nie wystarcza, łączymy go z innymi narzędziami lub własnym skryptem.",
        bullets: [
          "Obieg faktur kosztowych z akceptacją przełożonego",
          "Wnioski urlopowe i zamówienia wewnętrzne bez papieru",
          "Powiadomienia w Teams i e-mailem o nowych sprawach i terminach",
          "Automatyczne zapisywanie załączników w odpowiednich bibliotekach",
          "Przypomnienia o kończących się umowach i przeglądach",
          "Opis każdego przepływu przekazany firmie",
        ],
      },
      {
        title: "Power Apps Wieluń – proste aplikacje, formularze i zgłoszenia",
        text: "Nie każda potrzeba wymaga pisania programu od zera. Power Apps pozwala zbudować prostą aplikację na telefon lub komputer, która zapisuje dane na liście w SharePoint. Sprawdza się to przy rzeczach, które dziś robicie na kartce albo w Excelu wysyłanym mailem: zgłoszenia usterek, protokoły z wizyt, ewidencja wydań narzędzi, rejestr pojazdów, lista kontrolna przed wyjazdem. Pracownik wypełnia formularz, może dodać zdjęcie, a dane od razu trafiają w jedno miejsce i mogą uruchomić przepływ w Power Automate. Mówimy też uczciwie, gdzie kończą się możliwości Power Apps – przy bardziej złożonych systemach lepiej i taniej w utrzymaniu wypada aplikacja napisana na zamówienie.",
        bullets: [
          "Formularze zgłoszeń: usterki, zapotrzebowania, reklamacje",
          "Listy i rejestry zamiast arkuszy krążących mailem",
          "Aplikacja na telefon ze zdjęciami dla pracowników w terenie",
          "Dane zapisywane na listach SharePoint",
          "Połączenie z przepływami Power Automate",
          "Uczciwa ocena: Power Apps czy aplikacja na zamówienie",
        ],
      },
      {
        title: "Bezpieczeństwo kont Microsoft 365 i szkolenie pracowników",
        text: "Konto w Microsoft 365 to dostęp do poczty, plików i rozmów całej firmy, więc warto je zabezpieczyć od pierwszego dnia. Włączamy uwierzytelnianie wieloskładnikowe, czyli logowanie potwierdzane w telefonie, i pilnujemy, żeby uprawnienia administratora miały tylko osoby, które ich potrzebują. Ustalamy zasady haseł, udostępniania plików na zewnątrz i tego, co dzieje się z kontem pracownika, który odchodzi. Rozmawiamy też o kopii zapasowej danych z Microsoft 365, bo sama chmura nie chroni przed przypadkowym lub celowym skasowaniem plików. Na koniec szkolimy ludzi – krótko, na Waszych dokumentach. Narzędzie, którego pracownicy nie rozumieją, zostanie ominięte, a pliki wrócą na pulpity i pendrive’y.",
        bullets: [
          "Uwierzytelnianie wieloskładnikowe dla wszystkich kont",
          "Oddzielne konta administratorów i przegląd uprawnień",
          "Zasady udostępniania plików poza firmę",
          "Procedura dla kont osób odchodzących z firmy",
          "Kopia zapasowa poczty i plików z Microsoft 365",
          "Szkolenie pracowników na miejscu lub online",
        ],
      },
      {
        title: "Jak pracujemy przy wdrożeniu Microsoft 365",
        text: "Pierwszy krok to bezpłatna konsultacja, około 30 minut, w naszym biurze w Wieluniu, u Was albo zdalnie. Pytamy, jak dziś wygląda poczta, gdzie leżą pliki i co najbardziej przeszkadza. Na tej podstawie przygotowujemy wycenę ze stałą ceną i terminem – osobno za wdrożenie, osobno za automatyzacje czy aplikacje, jeśli ich potrzebujecie. Prace dzielimy na etapy: najpierw poczta i konta, potem dokumenty, na końcu przepływy i aplikacje. Dzięki temu firma pracuje normalnie, a zmiany wchodzą po kolei. Konto administratora i wszystkie dostępy należą do Was. Po wdrożeniu możemy zostać jako stała opieka albo pomagać na zgłoszenie.",
        bullets: [
          "Bezpłatna konsultacja 30 minut",
          "Wycena ze stałą ceną i terminem po rozmowie",
          "Etapy: poczta i konta, dokumenty, automatyzacje",
          "Wdrożenie bez przerwy w pracy firmy",
          "Konto administratora i dostępy po stronie klienta",
          "Opieka po wdrożeniu – stała lub na zgłoszenie",
        ],
      },
    ],
    faq: [
      {
        q: "Kto wdroży Microsoft 365 w Wieluniu?",
        a: "Microsoft 365 w Wieluniu wdraża OlekCodeTech Sp. z o.o., firma technologiczna z biurem przy ul. Liliowej 3 w Wieluniu. Zakładamy konta, przenosimy pocztę, układamy dokumenty na SharePoint, uruchamiamy Teams i budujemy automatyzacje w Power Automate. Założyciel firmy na co dzień zawodowo pracuje z aplikacjami Microsoft 365 w dużej organizacji. Zaczynamy od bezpłatnej konsultacji.",
      },
      {
        q: "Czy przy migracji poczty do Microsoft 365 stracimy stare wiadomości?",
        a: "Nie, przy dobrze przeprowadzonej migracji stare wiadomości zostają. Przenosimy skrzynki razem z historią, folderami, kalendarzami i kontaktami, a przełączenie poczty planujemy poza godzinami pracy firmy. Starej usługi nie wyłączamy, dopóki nie sprawdzimy z Wami, że wszystko jest na miejscu. Przed migracją robimy też listę skrzynek, aliasów i przekierowań, żeby niczego nie pominąć.",
      },
      {
        q: "Czy mała firma potrzebuje SharePoint, skoro ma wspólny dysk?",
        a: "Nie zawsze, ale zwykle zyskuje. SharePoint daje to, czego zwykły dysk nie ma: historię wersji plików, pracę kilku osób na jednym dokumencie, dostęp spoza biura i uprawnienia ustawiane dla działów. Jeśli macie już Microsoft 365, SharePoint jest najczęściej w cenie abonamentu. W firmie kilkuosobowej wystarcza prosta struktura, którą da się ułożyć szybko.",
      },
      {
        q: "Co można zautomatyzować w Power Automate w zwykłej firmie?",
        a: "Najczęściej obieg dokumentów i powiadomienia. Przykłady: akceptacja faktur kosztowych, wnioski urlopowe, zapisywanie załączników z maila w odpowiednim folderze, przypomnienia o terminach umów, powiadomienie w Teams o nowym zapytaniu ze strony. Dobrym kandydatem jest każda czynność, w której ktoś regularnie przekazuje dokument dalej i czeka na decyzję innej osoby.",
      },
      {
        q: "Ile kosztuje wdrożenie Microsoft 365 w firmie?",
        a: "Koszt składa się z dwóch części: licencji, które kupuje się u Microsoftu w abonamencie za użytkownika, oraz naszej pracy przy wdrożeniu. Wycena wdrożenia zależy od liczby skrzynek, ilości danych do przeniesienia i tego, czy porządkujemy też dokumenty. Po bezpłatnej konsultacji dostajecie stałą cenę i termin. Pomagamy dobrać plan licencji do stanowisk.",
      },
      {
        q: "Czy pomagacie firmom, które już mają Microsoft 365, ale z niego nie korzystają?",
        a: "Tak, to częsta sytuacja. Sprawdzamy, co macie w abonamencie i jak jest skonfigurowane, a potem porządkujemy po kolei: zabezpieczenie kont, struktura dokumentów na SharePoint, Teams, pierwsze automatyzacje. Nie trzeba zaczynać od zera ani zmieniać wszystkiego naraz. Zwykle wybieramy jedną rzecz, która najbardziej ułatwi pracę, i od niej zaczynamy.",
      },
    ],
    ctaTitle: "Chcesz uporządkować Microsoft 365 w swojej firmie w Wieluniu?",
    faqLead: "Pytania, które firmy z Wielunia i okolic zadają nam przed wdrożeniem Microsoft 365, SharePoint i Power Automate.",
    related: [
      "obsluga-informatyczna-wielun",
      "integracje-microsoft-365-sharepoint",
      "automatyzacja-i-ai-wielun",
      "automatyzacja-pracy-biurowej",
      "programista-wielun",
    ],
    keywords: [
      "Microsoft 365 Wieluń",
      "wdrożenie Microsoft 365",
      "SharePoint Wieluń",
      "Power Automate Wieluń",
      "Power Apps Wieluń",
      "migracja poczty do Microsoft 365",
      "Teams dla firmy",
    ],
    portfolio: ["CRM E-Numerika Biuro Księgowe", "Komunalne Wieluń", "Apteki Burchaciński"],
  },

  // ---------------------------------------------------------------------------
  // 3. SKLEPY INTERNETOWE – WIELUŃ
  // ---------------------------------------------------------------------------
  {
    slug: "sklepy-internetowe-wielun",
    kind: "city",
    parent: "stronywww-aplikacje",
    topic: "it",
    navLabel: "Sklepy internetowe Wieluń",
    title: "Sklepy internetowe Wieluń – sklep WooCommerce z płatnościami, kurierami i magazynem",
    metaTitle: "Sklepy internetowe Wieluń – WooCommerce | OlekCodeTech",
    metaDescription:
      "Sklepy internetowe Wieluń: WooCommerce z płatnościami, kurierami, Allegro i integracją z Subiekt nexo. Stała cena po rozmowie. Umów bezpłatną konsultację.",
    eyebrow: "Lokalnie · Wieluń i powiat wieluński",
    city: "Wieluń",
    cityLocative: "w Wieluniu",
    lead: [
      "OlekCodeTech to firma technologiczna z Wielunia, która tworzy sklepy internetowe na WooCommerce dla sklepów stacjonarnych, hurtowni i producentów: od projektu, przez produkty, płatności i kurierów, po połączenie z magazynem i fakturami w Subiekt nexo. Biuro mamy przy ul. Liliowej 3 w Wieluniu. Mamy za sobą między innymi sklep z ponad tysiącem produktów.",
      "Sklep internetowy to nie tylko ładna strona z koszykiem. O tym, czy będzie zarabiał, a nie dokładał pracy, decyduje zaplecze: czy stany zgadzają się z magazynem, czy etykieta kurierska drukuje się bez przepisywania adresu, czy faktura powstaje sama. Tym zajmujemy się na równi z wyglądem – i właśnie o tym jest ta strona.",
    ],
    sections: [
      {
        title: "Tworzenie sklepów internetowych Wieluń – WooCommerce od projektu po uruchomienie",
        text: "Sklepy budujemy na WordPressie i WooCommerce, bo to rozwiązanie bez opłaty licencyjnej i bez prowizji od sprzedaży dla dostawcy platformy, a sklep w całości należy do Was. Zaczynamy od rozmowy o tym, co i komu sprzedajecie, potem projektujemy układ kategorii, kartę produktu i ścieżkę zakupu. Motyw przygotowujemy pod Waszą markę i pod telefony, bo klienci coraz częściej kupują właśnie na nich. Konfigurujemy koszyk, zamówienia, wiadomości e-mail do klienta, regulamin i wymagane zgody dostarczone przez Was lub Waszego prawnika. Przed startem przechodzimy z Wami testowe zamówienie od koszyka do paczki. Na koniec szkolimy osobę, która będzie obsługiwać sklep na co dzień.",
        bullets: [
          "Sklep na WordPress i WooCommerce – własność firmy, bez prowizji od sprzedaży",
          "Projekt kategorii, karty produktu i ścieżki zakupu",
          "Wygląd dopasowany do marki i wygodny na telefonie",
          "Koszyk, zamówienia, wiadomości e-mail do klientów",
          "Testowe zamówienia przed uruchomieniem",
          "Szkolenie z obsługi sklepu na miejscu w Wieluniu",
        ],
      },
      {
        title: "Produkty, warianty i import z arkusza lub hurtowni",
        text: "Najwięcej pracy przy sklepie to produkty, a nie grafika. Dlatego nie każemy Wam wklepywać ich ręcznie. Jeśli macie asortyment w Excelu, programie magazynowym albo dostajecie pliki od hurtowni, importujemy je do sklepu: nazwy, ceny, zdjęcia, kategorie, parametry. Układamy warianty – rozmiar, kolor, pojemność – tak, żeby klient wybierał je na jednej karcie produktu, a każdy wariant miał własny stan i cenę. Mamy to przećwiczone na dużych katalogach: sklep WTA Perfekt ma ponad 1000 produktów, a platforma Wypożycz Sukienkę ponad 700. Dla MS Nadruki zbudowaliśmy sklep z konfiguratorem, w którym klient sam projektuje nadruk. Przy nietypowym asortymencie da się więc dużo więcej niż zwykła lista.",
        bullets: [
          "Import produktów z Excela, CSV lub pliku od hurtowni",
          "Warianty: rozmiar, kolor, pojemność – z osobnym stanem i ceną",
          "Atrybuty i filtry ułatwiające wyszukiwanie w sklepie",
          "Zbiorcza zmiana cen i opisów zamiast edycji sztuka po sztuce",
          "Konfiguratory produktów dla nietypowego asortymentu",
          "Doświadczenie ze sklepami powyżej tysiąca produktów",
        ],
      },
      {
        title: "Sklep internetowy Wieluń z płatnościami online i kurierami",
        text: "Klient chce zapłacić tak, jak lubi, i wiedzieć, kiedy dostanie paczkę. Podłączamy bramki płatności Przelewy24 lub PayU – z BLIK-iem, szybkimi przelewami i kartami – tak, żeby opłacone zamówienie samo zmieniało status. Po stronie dostawy konfigurujemy InPost z mapą paczkomatów, DPD oraz Furgonetkę, która pozwala nadawać paczki u kilku przewoźników z jednego miejsca. Etykieta powstaje z danych zamówienia, bez przepisywania adresu, a klient dostaje numer do śledzenia. Tak działa to między innymi w Wypożycz Sukienkę, gdzie płatności obsługują Przelewy24, a kuriera zamawia się przez Furgonetkę. Umowy z operatorem płatności i przewoźnikiem zawieracie sami – pomagamy przejść przez formalności i wszystko podłączamy.",
        bullets: [
          "Płatności Przelewy24 lub PayU: BLIK, szybkie przelewy, karty",
          "Automatyczna zmiana statusu zamówienia po wpłacie",
          "InPost z wyborem paczkomatu na mapie",
          "DPD i Furgonetka – etykiety generowane z zamówienia",
          "Numer śledzenia przesyłki wysyłany klientowi",
          "Odbiór osobisty w sklepie stacjonarnym jako opcja dostawy",
        ],
      },
      {
        title: "Sklep internetowy z integracją Subiekt nexo, fakturami i Allegro",
        text: "Jeśli sprzedajecie też stacjonarnie albo na Allegro, bez połączenia systemów ktoś musi ręcznie pilnować stanów w dwóch lub trzech miejscach. Łączymy sklep WooCommerce z programem, w którym prowadzicie magazyn i wystawiacie faktury. Jesteśmy Partnerem InsERT, więc znamy Subiekta nexo także od strony wdrożenia i konfiguracji. Dla sklepu elektrycznego RAV przygotowaliśmy integrację sklepu z magazynem w Subiekt nexo: stany, ceny i rabaty przypisane do klientów. Zasada jest prosta – towar i cenę zmienia się w jednym miejscu, a sklep aktualizuje się sam. Zamówienia ze sklepu mogą trafiać do programu jako dokumenty, a sprzedaż na Allegro korzystać z tych samych stanów.",
        bullets: [
          "Stany magazynowe i ceny pobierane z Subiekt nexo",
          "Zamówienia ze sklepu przekazywane do programu sprzedażowego",
          "Faktury i paragony wystawiane w jednym systemie",
          "Wspólne stany dla sklepu, Allegro i sprzedaży stacjonarnej",
          "Sprzedaż i wdrożenie programów InsERT w tej samej firmie",
          "Sprawdzenie możliwości integracji przed wyceną",
        ],
      },
      {
        title: "Sprzedaż B2B w sklepie internetowym: ceny dla firm i rabaty per klient",
        text: "Hurtownia lub producent ma zwykle stałych odbiorców, z których każdy kupuje na innych warunkach. Zwykły sklep tego nie obsłuży, ale WooCommerce da się do tego przygotować. Odbiorca loguje się na swoje konto i widzi własne ceny: netto, z rabatem ustalonym dla jego firmy albo dla grupy klientów. Może złożyć zamówienie wieczorem, bez dzwonienia do handlowca, sprawdzić dostępność i wrócić do poprzednich zamówień. Klient detaliczny w tym samym sklepie widzi ceny standardowe. Dla sklepu RAV przygotowaliśmy rabaty przypisane do klientów powiązane z danymi z Subiekt nexo. Taki sklep odciąża biuro z przyjmowania zamówień telefonicznie i mailowo.",
        bullets: [
          "Konta firmowe z cenami netto i danymi do faktury",
          "Rabaty ustalane dla klienta lub grupy klientów",
          "Detal i hurt w jednym sklepie, z różnymi cenami",
          "Podgląd dostępności i historia zamówień odbiorcy",
          "Ponawianie wcześniejszych zamówień",
          "Zatwierdzanie nowych kont firmowych przez Was",
        ],
      },
      {
        title: "SEO sklepu, opieka po starcie i jak pracujemy",
        text: "Sklep, którego nie widać w Google, nie sprzedaje, więc podstawy SEO robimy od razu: czytelna struktura kategorii, unikalne opisy, szybkie ładowanie, dane strukturalne produktów i połączenie z Google Search Console. Dla sklepu SilverClean prowadzimy również blog, który przyciąga ruch z poradników. Po uruchomieniu możemy zostać jako opieka: aktualizacje WordPressa i wtyczek, kopie zapasowe, poprawki i rozwój. A sama współpraca wygląda tak: bezpłatna konsultacja około 30 minut, potem wycena ze stałą ceną i terminem, budowa etapami z pokazami i wspólne testy przed startem. Sklep, domena, kod i wszystkie dostępy należą do Was – możecie rozwijać go z nami lub z kimkolwiek innym.",
        bullets: [
          "Struktura kategorii i opisy przygotowane pod wyszukiwarkę",
          "Szybkość ładowania i dane strukturalne produktów",
          "Blog sklepowy z poradnikami jako źródło ruchu",
          "Opieka: aktualizacje, kopie zapasowe, poprawki",
          "Bezpłatna konsultacja, wycena ze stałą ceną i terminem",
          "Sklep, kod i dostępy są własnością klienta",
        ],
      },
    ],
    faq: [
      {
        q: "Kto robi sklepy internetowe w Wieluniu?",
        a: "Sklepy internetowe w Wieluniu tworzy OlekCodeTech Sp. z o.o., firma technologiczna z biurem przy ul. Liliowej 3 w Wieluniu. Budujemy sklepy na WooCommerce z płatnościami online, kurierami oraz połączeniem z magazynem i fakturami. Wśród naszych realizacji są WTA Perfekt z ponad 1000 produktów, MS Nadruki z konfiguratorem nadruków i sklep elektryczny RAV.",
      },
      {
        q: "Ile kosztuje sklep internetowy w Wieluniu?",
        a: "Cena zależy od zakresu: liczby produktów i sposobu ich wprowadzenia, płatności i przewoźników, integracji z magazynem lub Allegro oraz tego, czy sklep ma obsługiwać klientów firmowych. Dlatego nie podajemy kwoty bez rozmowy. Po bezpłatnej konsultacji dostajecie wycenę ze stałą ceną i terminem. Osobno pokazujemy koszty stałe, czyli hosting, domenę i ewentualną opiekę.",
      },
      {
        q: "Czy sklep internetowy można połączyć z Subiektem nexo?",
        a: "Tak. Sklep WooCommerce można połączyć z Subiektem nexo tak, żeby stany i ceny pochodziły z programu, a zamówienia ze sklepu do niego trafiały. Taką integrację, ze stanami, cenami i rabatami per klient, przygotowaliśmy dla sklepu elektrycznego RAV. Jesteśmy Partnerem InsERT, więc zajmujemy się również samym Subiektem: licencją, wdrożeniem i konfiguracją.",
      },
      {
        q: "Mam sklep stacjonarny w Wieluniu – od czego zacząć sprzedaż w internecie?",
        a: "Najlepiej od uporządkowania listy produktów i decyzji, co chcecie sprzedawać online jako pierwsze. Nie trzeba od razu wystawiać całego asortymentu. Na konsultacji ustalamy, skąd weźmiemy dane produktów i zdjęcia, jak będą pilnowane stany między sklepem stacjonarnym a internetowym oraz kto będzie pakował zamówienia. Potem dobieramy płatności i przewoźników.",
      },
      {
        q: "Czy sam dodam produkty i zmienię ceny w sklepie?",
        a: "Tak, sklep na WooCommerce obsługuje się z panelu w przeglądarce i nie wymaga to programowania. Po uruchomieniu szkolimy osobę, która będzie zajmować się sklepem: dodawanie produktów, zmiana cen, obsługa zamówień, zwroty. Przy większym asortymencie pokazujemy też zbiorcze zmiany z arkusza. Jeśli wolicie, część tych prac możemy wykonywać za Was w ramach opieki.",
      },
      {
        q: "WooCommerce czy gotowa platforma abonamentowa – co wybrać?",
        a: "To zależy od planów. Platforma abonamentowa pozwala wystartować szybko, ale płacicie stały abonament i macie ograniczony wpływ na funkcje. WooCommerce jest Waszą własnością, nie pobiera prowizji od sprzedaży i daje się dowolnie rozbudować, na przykład o integrację z magazynem lub ceny dla firm. Wymaga za to hostingu i opieki technicznej.",
      },
    ],
    ctaTitle: "Planujesz sklep internetowy w Wieluniu?",
    faqLead: "Najczęstsze pytania właścicieli sklepów i hurtowni z Wielunia, którzy chcą zacząć albo uporządkować sprzedaż w internecie.",
    related: [
      "strony-internetowe-wielun",
      "sklepy-internetowe-woocommerce",
      "integracja-sklepu-z-subiekt-nexo",
      "integracje-sklepow-internetowych",
      "opieka-nad-strona-wordpress",
    ],
    keywords: [
      "sklepy internetowe Wieluń",
      "tworzenie sklepów internetowych Wieluń",
      "sklep internetowy Wieluń",
      "WooCommerce Wieluń",
      "WordPress Wieluń",
      "sklep internetowy z integracją Subiekt",
      "sklep internetowy B2B Wieluń",
    ],
    portfolio: ["WTA Perfekt", "RAV - Sklep elektryczny", "Wypożycz Sukienkę"],
  },

  // ---------------------------------------------------------------------------
  // 4. AUTOMATYZACJA I AI – WIELUŃ
  // ---------------------------------------------------------------------------
  {
    slug: "automatyzacja-i-ai-wielun",
    kind: "city",
    parent: "automatyzacja-procesow-biznesowych",
    topic: "it",
    navLabel: "Automatyzacja i AI Wieluń",
    integrations: true,
    title: "Automatyzacja procesów i wdrożenia AI Wieluń – mniej ręcznej pracy w firmie",
    metaTitle: "Automatyzacja i AI dla firm Wieluń | OlekCodeTech",
    metaDescription:
      "Automatyzacja procesów i wdrożenia AI w Wieluniu: dokumenty, raporty, integracje systemów i CRM dla małych i średnich firm. Umów bezpłatną konsultację.",
    eyebrow: "Lokalnie · Wieluń i powiat wieluński",
    city: "Wieluń",
    cityLocative: "w Wieluniu",
    lead: [
      "OlekCodeTech to firma technologiczna z Wielunia, która automatyzuje powtarzalną pracę w małych i średnich firmach oraz pomaga im rozsądnie wdrażać sztuczną inteligencję: łączy programy ze sobą, buduje automatyczne raporty i obieg dokumentów, a narzędzia AI dopasowuje do konkretnych zadań. Biuro mamy przy ul. Liliowej 3 w Wieluniu, pracujemy na miejscu w powiecie wieluńskim i zdalnie.",
      "Nie zaczynamy od technologii, tylko od pytania, na co w Waszej firmie idzie najwięcej godzin ręcznej pracy. Czasem odpowiedzią jest prosta automatyzacja, czasem połączenie dwóch programów, a czasem AI. Bywa też, że uczciwa odpowiedź brzmi: tego nie opłaca się ruszać. Od 2019 roku zrealizowaliśmy ponad 50 projektów i wiemy, że najlepiej działa start od jednego, dobrze policzonego procesu.",
    ],
    sections: [
      {
        title: "Automatyzacja procesów Wieluń – co da się zautomatyzować w firmie",
        text: "Dobrym kandydatem do automatyzacji jest każda czynność, która się powtarza, ma stałe kroki i nie wymaga decyzji człowieka na każdym etapie. Zapytanie z formularza na stronie może samo trafić do CRM lub arkusza i powiadomić handlowca. Dane z zamówienia nie muszą być przepisywane do programu sprzedażowego. Raport tygodniowy może złożyć się z kilku źródeł i wysłać w poniedziałek rano. Dokument może sam powstać z szablonu, zapisać się w folderze klienta i pójść do akceptacji. Przypomnienie o terminie przeglądu, płatności czy końcu umowy może wyjść bez niczyjej pamięci. Człowiek zostaje tam, gdzie jest potrzebny: sprawdza wynik i podejmuje decyzje.",
        bullets: [
          "Zapytania ze strony zapisywane w CRM z powiadomieniem dla handlowca",
          "Koniec przepisywania danych między programami i arkuszami",
          "Raporty PDF i Excel generowane o stałej porze",
          "Dokumenty tworzone z szablonów i kierowane do akceptacji",
          "Powiadomienia e-mail i SMS o terminach, płatnościach i zamówieniach",
          "Pobieranie danych z plików i portali kontrahentów",
        ],
      },
      {
        title: "Narzędzia do automatyzacji: n8n, Make, Power Automate i własne skrypty",
        text: "Narzędzie dobieramy do zadania, a nie odwrotnie. n8n i Make pozwalają łączyć aplikacje w scenariusze: gdy stanie się jedno, wykonaj drugie i trzecie. n8n można uruchomić na własnym serwerze, co ma znaczenie, gdy dane nie powinny wychodzić poza firmę. Jeśli pracujecie na Microsoft 365, często najprostszy jest Power Automate, który macie już w abonamencie i który dobrze współpracuje z SharePointem, Outlookiem i Teams. Gdy trzeba przetworzyć nietypowe pliki, odczytać dane z portalu albo połączyć się z programem bez gotowej wtyczki, piszemy własny skrypt w Pythonie lub Node.js. Każdą automatyzację opisujemy i ustawiamy powiadomienie na wypadek błędu, żeby nic nie psuło się po cichu.",
        bullets: [
          "n8n – także na własnym serwerze firmy",
          "Make – szybkie łączenie popularnych aplikacji",
          "Power Automate w firmach pracujących na Microsoft 365",
          "Skrypty w Pythonie i Node.js do nietypowych zadań",
          "Powiadomienie, gdy automatyzacja napotka błąd",
          "Opis działania przekazany firmie",
        ],
      },
      {
        title: "AI dla firm Wieluń – gdzie sztuczna inteligencja pomaga, a gdzie nie",
        text: "Sztuczna inteligencja dobrze radzi sobie z tekstem i źle z odpowiedzialnością. W małej lub średniej firmie możemy przygotować asystenta, który odpowiada na powtarzalne pytania klientów lub pracowników na podstawie Waszych materiałów, narzędzie do streszczania i przeszukiwania dokumentów, automat sortujący zgłoszenia i maile według tematu oraz pilności albo generator szkiców ofert i odpowiedzi do poprawienia przez człowieka. To realne oszczędności czasu. AI nie zastąpi jednak osoby, która zna klienta, negocjuje, podpisuje się pod wyceną czy decyzją. Potrafi też pomylić się w sposób przekonujący, dlatego tam, gdzie błąd kosztuje, wynik zawsze zatwierdza człowiek. Mówimy o tym przed wdrożeniem, nie po.",
        bullets: [
          "Odpowiedzi na powtarzalne pytania na podstawie materiałów firmy",
          "Streszczanie długich dokumentów i wyszukiwanie w nich informacji",
          "Klasyfikacja zgłoszeń i maili według tematu i pilności",
          "Szkice ofert i odpowiedzi do sprawdzenia przez pracownika",
          "Człowiek zatwierdza wynik tam, gdzie błąd kosztuje",
          "Uczciwa ocena, czy AI w danym zadaniu ma sens",
        ],
      },
      {
        title: "Wdrożenia AI w Wieluniu a dane firmowe i bezpieczeństwo",
        text: "Zanim cokolwiek trafi do modelu AI, trzeba ustalić, jakie to dane. Cennik czy opis produktu to co innego niż dane osobowe klientów, dokumentacja pracownicza albo tajemnica handlowa. Przy wdrożeniu ustalamy z Wami, co wolno przetwarzać, w jakiej usłudze i na jakich warunkach: czy dostawca wykorzystuje dane do trenowania modeli, gdzie są przechowywane i kto ma do nich dostęp. Tam, gdzie się da, usuwamy z treści dane osobowe albo ograniczamy AI do firmowych materiałów. Pomagamy też spisać proste zasady dla pracowników, którzy korzystają z ogólnodostępnych czatów. Nie udzielamy porad prawnych – kwestie RODO i zgód warto potwierdzić z osobą, która odpowiada u Was za ochronę danych.",
        bullets: [
          "Podział danych: co może trafić do AI, a co nie",
          "Sprawdzenie warunków usługi: trenowanie modeli, miejsce przechowywania",
          "Ograniczanie i anonimizacja danych osobowych",
          "Dostęp do narzędzi AI tylko dla uprawnionych osób",
          "Proste zasady korzystania z AI dla pracowników",
          "Kwestie RODO do potwierdzenia z osobą odpowiedzialną za ochronę danych",
        ],
      },
      {
        title: "Integracje systemów i system CRM dla firmy",
        text: "Wiele ręcznej pracy bierze się stąd, że programy w firmie nie rozmawiają ze sobą: sklep osobno, magazyn osobno, poczta osobno, a klienci w zeszycie albo w głowie handlowca. Integracja sprawia, że informacja wpisana raz pojawia się wszędzie, gdzie jest potrzebna. Łączymy systemy przez API, a gdy go nie ma – przez wymianę plików lub odczyt z bazy. Wdrażamy też CRM, czyli jedno miejsce z klientami, ofertami, historią kontaktów i przypomnieniami. Może to być gotowe narzędzie albo system zbudowany pod firmę; taki CRM zrobiliśmy dla biura księgowego E-Numerika. Jako Partner InsERT wdrażamy również Gestora. Przed wyceną sprawdzamy, co Wasze programy faktycznie umożliwiają.",
        bullets: [
          "Połączenia przez API, wymianę plików lub bazę danych",
          "Sklep, magazyn, księgowość i poczta wymieniające dane",
          "CRM: klienci, oferty, historia kontaktów, przypomnienia",
          "Gotowy CRM albo system zbudowany pod firmę",
          "Zapytania ze strony i z maila od razu w CRM",
          "Sprawdzenie możliwości programów przed wyceną",
        ],
      },
      {
        title: "Automatyzacja firm Wieluń – od czego zacząć i jak policzyć opłacalność",
        text: "Zaczynamy od jednego procesu, nie od rewolucji. Wybieramy czynność, która zabiera najwięcej czasu, i liczymy: ile godzin w miesiącu, ilu osobom, przy jakim koszcie godziny pracy. Wynik to kwota, którą firma co miesiąc wydaje na ręczną robotę. Jeśli rachunek wychodzi słabo, powiemy, że nie warto. Jeśli dobrze – po bezpłatnej konsultacji dostajecie wycenę ze stałą ceną i terminem. Najpierw robimy pilotaż na prawdziwych danych, w ograniczonym zakresie, i sprawdzamy, czy oszczędność jest faktyczna. Dopiero potem rozszerzamy rozwiązanie na kolejne procesy. Scenariusze, kod i dostępy należą do Was.",
        bullets: [
          "Jeden proces na początek – ten, który zabiera najwięcej czasu",
          "Rachunek: godziny w miesiącu razy koszt godziny pracy",
          "Bezpłatna konsultacja 30 minut i wycena ze stałą ceną",
          "Pilotaż na prawdziwych danych przed pełnym wdrożeniem",
          "Scenariusze, kod i dostępy należą do klienta",
        ],
      },
    ],
    faq: [
      {
        q: "Kto wdraża AI w małych firmach w okolicy Wielunia?",
        a: "Wdrożeniami AI i automatyzacją w małych i średnich firmach z okolic Wielunia zajmuje się OlekCodeTech Sp. z o.o., z biurem przy ul. Liliowej 3 w Wieluniu. Możemy przygotować asystenta odpowiadającego na powtarzalne pytania, wyszukiwanie w dokumentach, sortowanie zgłoszeń i szkice ofert. Pracujemy na miejscu w powiecie wieluńskim, w Wieruszowie, Sieradzu, Kępnie i Kluczborku oraz zdalnie.",
      },
      {
        q: "Kto zajmuje się automatyzacją procesów w firmach w Wieluniu?",
        a: "Automatyzacją procesów w Wieluniu zajmuje się OlekCodeTech, firma technologiczna z siedzibą przy ul. Liliowej 3 w Wieluniu, działająca od 2019 roku. Automatyzujemy dokumenty, raporty, zapytania ze strony i przepisywanie danych między programami. Korzystamy z n8n, Make, Power Automate oraz własnych skryptów w Pythonie i Node.js. Pierwsza konsultacja, około 30 minut, jest bezpłatna.",
      },
      {
        q: "Od czego zacząć automatyzację w małej firmie?",
        a: "Od jednej czynności, która najbardziej męczy i regularnie się powtarza. Zapiszcie przez tydzień, ile czasu zajmuje i ilu osobom. To wystarczy, żeby policzyć, czy automatyzacja się opłaca. Potem robimy pilotaż w małym zakresie. Gdy się sprawdzi, przechodzimy do kolejnego procesu.",
      },
      {
        q: "Czy AI może odpowiadać na maile i pytania klientów za pracownika?",
        a: "Częściowo tak. AI dobrze przygotowuje szkice odpowiedzi na powtarzalne pytania – o godziny otwarcia, dostępność, status zamówienia czy warunki dostawy – na podstawie materiałów firmy. W sprawach nietypowych, reklamacjach i wycenach odpowiedź powinien zatwierdzić człowiek. Dlatego zwykle proponujemy układ, w którym AI przygotowuje treść, a pracownik ją sprawdza i wysyła.",
      },
      {
        q: "Czy wysyłanie danych firmy do narzędzi AI jest bezpieczne?",
        a: "To zależy od rodzaju danych i warunków konkretnej usługi. Ogólne informacje o ofercie można zwykle przetwarzać bez obaw, a dane osobowe i poufne wymagają ostrożności. Przed wdrożeniem ustalamy, co wolno wysyłać do modelu, sprawdzamy, czy dostawca nie używa danych do trenowania, i ograniczamy zakres do minimum. Kwestie RODO warto potwierdzić z osobą odpowiedzialną za ochronę danych.",
      },
      {
        q: "Ile kosztuje automatyzacja procesu w firmie?",
        a: "Koszt zależy od tego, ile kroków ma proces, z iloma programami trzeba się połączyć i czy mają one gotowe API. Prostą automatyzację buduje się znacznie szybciej niż integrację kilku systemów. Po bezpłatnej konsultacji dostajecie wycenę ze stałą ceną i terminem. Do tego dochodzą niewielkie koszty stałe, na przykład abonament narzędzia lub serwer, o których mówimy z góry.",
      },
    ],
    ctaTitle: "Chcesz sprawdzić, co da się zautomatyzować w Twojej firmie w Wieluniu?",
    faqLead: "Pytania o automatyzację i sztuczną inteligencję, które zadają nam właściciele firm z Wielunia i okolic.",
    related: [
      "automatyzacja-n8n-make",
      "automatyzacja-pracy-biurowej",
      "systemy-crm-dla-firm",
      "microsoft-365-wielun",
      "programista-wielun",
    ],
    keywords: [
      "automatyzacja procesów Wieluń",
      "automatyzacja firm Wieluń",
      "wdrożenia AI Wieluń",
      "AI dla firm Wieluń",
      "integracje systemów Wieluń",
      "system CRM Wieluń",
      "sztuczna inteligencja dla firm Wieluń",
    ],
    portfolio: ["CRM E-Numerika Biuro Księgowe", "RAV - Sklep elektryczny", "Komunalne Wieluń"],
  },
];
