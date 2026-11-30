import type { Metadata } from "next";
import InquiryCart, { type InquiryProduct } from "@/components/InquiryCart";
import PageHero from "@/components/PageHero";
import { Container } from "@/components/ui";
import { insertProducts } from "@/data/landings";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/zapytanie-insert/",
  title: "Wycena programów InsERT – zapytanie ofertowe | OlekCodeTech",
  description: "Wybierz programy InsERT (Subiekt, Rachmistrz, Rewizor, Gratyfikant, Gestor), podaj liczbę stanowisk i wyślij zapytanie. Wycenę z wdrożeniem przygotujemy w 1 dzień.",
});

export default function InsertInquiryPage() {
  const products: InquiryProduct[] = insertProducts.map((l) => ({
    slug: l.slug,
    name: l.product?.name ?? l.title,
    purpose: l.title.split(" - ").slice(1).join(" - "),
    line: l.product?.line ?? "nexo",
    image: l.product?.image ?? "/images/partners/insert-partner.svg",
  }));

  return (
    <>
      <PageHero
        eyebrow="Partner InsERT · wycena"
        title="Zapytanie o programy InsERT"
        crumbs={[
          { label: "Oferta", href: "/oferta/" },
          { label: "Programy InsERT", href: "/programy-insert-nexo/" },
          { label: "Zapytanie o wycenę", href: "/zapytanie-insert/" },
        ]}
        lead="Zaznacz programy, podaj liczbę stanowisk i zaznacz, przy czym mamy pomóc. Nic tu nie płacisz: w odpowiedzi dostaniesz wycenę z aktualnymi cenami producenta, promocjami i kosztem wdrożenia."
        wide
      />
      <section className="pb-16 lg:pb-24">
        <Container>
          <InquiryCart products={products} />
        </Container>
      </section>
    </>
  );
}
