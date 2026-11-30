/**
 * Opinie z Profilu Firmy w Google (stan na 30.11.2026: 19 opinii, średnia 5,0).
 * Treść przepisana bez zmian z wizytówki; autorzy podpisani imieniem i pierwszą literą nazwiska.
 * Po przybyciu nowych opinii zaktualizuj `count` i `checked`.
 */
export const googleReviews = {
  rating: "5,0",
  count: 19,
  checked: "listopad 2026",
  url: "https://www.google.com/maps/search/?api=1&query=OlekCodeTech+Wielu%C5%84",
  items: [
    {
      author: "Tomasz S.",
      text: "Współpracuję z Panem Piotrem w zakresie strony internetowej, działań w social media oraz bieżącego wsparcia technicznego. Od samego początku wszystko przebiega wzorowo – projekty realizowane są terminowo, z dużym profesjonalizmem i pełnym zaangażowaniem.",
      excerpt: true,
    },
    {
      author: "Damian D.",
      text: "Jestem bardzo zadowolony ze współpracy firmą OlekCodeTech. Piotrek mimo młodego wieku posiada duże doświadczenie w swojej branży co było widoczne w jakości i szybkości wykonania zlecenia. Po przekazaniu materiałów i omówieniu wszelkich prac Piotrek zadbał już o każdy detal na mojej stronie firmowej. Gorąco polecam!",
    },
    {
      author: "Tomasz B.",
      text: "Polecam, od kilku miesięcy współpracuje z firmą i nie ma problemów. Wszystko załatwiane od ręki. Próby tworzenia dodatkowych stron lub zmian nie jest problemem. Jestem zadowolony",
    },
    {
      author: "TCHX",
      text: "Serdecznie polecamy współpracę z firmą OlekCodeTech. Jesteśmy bardzo zadowoleni z efektów. Kontakt z właścicielem 24/7 oraz ekspresowa realizacja.",
    },
    {
      author: "Rafał L.",
      text: "Bardzo szybka i sprawna obsługa. Na pewno polecę każdemu, kto chciałby mieć własną stronę. Dobre pierwsze wrażenie utrzymuje się do samego końca współpracy :)",
    },
    {
      author: "Kamila S.",
      text: "Jestem w 100% zadowolona ze strony internetowej. Pełen profesjonalizm na każdym etapie. Polecam serdecznie! :)",
    },
  ] as { author: string; text: string; excerpt?: boolean }[],
};
