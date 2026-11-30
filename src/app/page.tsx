import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import ClientsMarquee from "@/components/ClientsMarquee";
import { cases } from "@/data/cases";
import PortfolioGrid from "@/components/PortfolioGrid";
import { AboutTeaser, BlogTeaser, CtaBand, ServicesGrid, StatsBand } from "@/components/sections";
import Faq from "@/components/Faq";
import Reviews from "@/components/Reviews";
import { homeFaq } from "@/data/home-faq";
import { Statement } from "@/components/home";
import { Button, Container, SectionHeading } from "@/components/ui";
import { portfolio } from "@/data/portfolio";
import InsertPartner from "@/components/InsertPartner";
import { site } from "@/data/site";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = pageMeta({
  path: "/",
  title: "OlekCodeTech Wieluń – strony internetowe, aplikacje i IT",
  description: "Strony internetowe, sklepy, aplikacje dedykowane, automatyzacje AI i obsługa IT dla firm. Software house z Wielunia, ponad 50 realizacji. Bezpłatna konsultacja.",
});

const featuredTitles = [
  "System TMS – OlekCodeTech × KOVERN",
  "IJK Transport – Krzysztof Maślanka",
  "DS Paliwa",
  "SZYJA Hair Academy",
  "RAV - Sklep elektryczny",
  "CRM E-Numerika Biuro Księgowe",
];

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);
  const caseSlugs = Object.fromEntries(cases.map((c) => [c.portfolioTitle, c.slug]));
  const featured = featuredTitles.map((t) => portfolio.find((p) => p.title === t)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <Hero />
      <ClientsMarquee />
      <InsertPartner />
      <Statement />

      <section className="pb-16 lg:pb-24">
        <Container>
          <SectionHeading
            eyebrow="Kompleksowe podejście do IT"
            title="Kompleksowe usługi IT dla firm"
            lead="Od strony internetowej, przez aplikacje dedykowane, integracje i automatyzacje, po stałą opiekę IT. Wybierz obszar, który chcesz uporządkować – albo oddaj nam całość."
            align="center"
            className="mb-14"
          />
          <ServicesGrid />
        </Container>
      </section>

      <StatsBand />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Nasze realizacje" title="Projekty, które pracują na wynik" lead="Strony, sklepy i systemy dla firm z różnych branż – od produkcji po usługi." />
            <Button href="/portfolio/" variant="outline">
              Zobacz więcej projektów
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <PortfolioGrid items={featured} caseSlugs={caseSlugs} />
        </Container>
      </section>

      <Reviews />
      <AboutTeaser />
      <BlogTeaser posts={posts} />
      <Faq items={homeFaq} title="OlekCodeTech w pigułce" eyebrow="Najczęstsze pytania" lead="Krótkie odpowiedzi dla osób, które trafiają do nas pierwszy raz." />
      <CtaBand video={false} />
    </>
  );
}
