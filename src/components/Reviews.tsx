import { ArrowUpRight, Star } from "lucide-react";
import { googleReviews } from "@/data/reviews";
import { Container, SectionHeading } from "./ui";
import Reveal from "./Reveal";

function Stars() {
  return (
    <span className="inline-flex gap-0.5 text-cyan" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="h-4 w-4 fill-current" />
      ))}
    </span>
  );
}

/** Opinie klientów z Profilu Firmy w Google – prawdziwe cytaty, z linkiem do źródła. */
export default function Reviews({ limit = 6 }: { limit?: number }) {
  const { rating, count, checked, url, items } = googleReviews;
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Opinie klientów"
            title={`${rating} na 5 w Google – ${count} opinii`}
            lead="Cytaty pochodzą z naszej wizytówki Google. Każdą opinię można sprawdzić u źródła."
          />
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-pill border border-line px-6 py-3 font-display text-sm font-semibold text-snow transition hover:border-cyan hover:text-cyan"
          >
            Zobacz wszystkie w Google
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, limit).map((r, i) => (
            <Reveal key={r.author} as="li" delay={i * 60}>
              <figure className="flex h-full flex-col rounded-3xl border border-line bg-ink-2/60 p-6">
                <Stars />
                <span className="sr-only">Ocena: 5 na 5</span>
                <blockquote className="mt-4 text-body">
                  „{r.text}
                  {r.excerpt ? " (…)" : ""}”
                </blockquote>
                <figcaption className="mt-auto pt-5 text-sm">
                  <span className="font-display font-semibold text-snow">{r.author}</span>
                  <span className="text-muted"> · opinia w Google</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">Stan na {checked}.</p>
      </Container>
    </section>
  );
}
