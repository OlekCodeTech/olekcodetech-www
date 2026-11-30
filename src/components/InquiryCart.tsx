"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Minus, Plus, Send, Trash2 } from "lucide-react";
import { site } from "@/data/site";
import { inquiry, useInquiry } from "@/lib/inquiry";
import { RECAPTCHA_SITE_KEY, getRecaptchaToken, loadRecaptcha } from "@/lib/recaptcha";
import { cn } from "@/lib/utils";
import { InquiryToggle } from "./InquiryButtons";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export type InquiryProduct = { slug: string; name: string; purpose: string; line: string; image: string };

/** Usługi, które klient może dobrać do programów – trafiają do treści zapytania. */
const SERVICES = [
  { id: "wdrozenie", label: "Instalacja i konfiguracja pod naszą firmę" },
  { id: "dane", label: "Przeniesienie danych z obecnego programu" },
  { id: "szkolenie", label: "Szkolenie pracowników" },
  { id: "ksef", label: "Przygotowanie do KSeF" },
  { id: "sklep", label: "Połączenie ze sklepem internetowym" },
  { id: "opieka", label: "Stała opieka po wdrożeniu" },
];

const SITUATIONS = ["Kupujemy pierwszy program", "Mamy już program InsERT (rozbudowa lub nowa wersja)", "Przechodzimy z programu innej firmy"];

type Status = "idle" | "sending" | "ok" | "error";

const inputCls =
  "w-full rounded-2xl border border-line bg-ink px-4 py-3.5 text-snow placeholder:text-muted/80 transition-colors focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/30";

export default function InquiryCart({ products }: { products: InquiryProduct[] }) {
  const items = useInquiry();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const lines = ["nexo", "nexo PRO", "GT", "online"].map((line) => ({ line, list: products.filter((p) => p.line === line) })).filter((g) => g.list.length);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("website")) return; // honeypot
    if (items.length === 0) {
      setStatus("error");
      setError("Dodaj do zapytania przynajmniej jeden program.");
      return;
    }
    const services = SERVICES.filter((s) => fd.get(`svc-${s.id}`) === "on").map((s) => s.label);
    const company = String(fd.get("company") || "").trim();
    const nip = String(fd.get("nip") || "").trim();
    const notes = String(fd.get("notes") || "").trim();
    const message = [
      "ZAPYTANIE O PROGRAMY InsERT",
      "",
      "Programy:",
      ...items.map((i) => `- ${i.name} – liczba stanowisk / licencji: ${i.qty}`),
      "",
      "Usługi:",
      ...(services.length ? services.map((s) => `- ${s}`) : ["- (nie zaznaczono)"]),
      "",
      `Sytuacja: ${String(fd.get("situation") || "nie podano")}`,
      `Firma: ${company || "nie podano"}`,
      `NIP: ${nip || "nie podano"}`,
      "",
      "Uwagi:",
      notes || "(brak)",
    ].join("\n");
    const payload = {
      website: "",
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      subject: `Zapytanie o programy InsERT (${items.length})`,
      message,
      consent: fd.get("consent") === "on",
      source: window.location.href,
      sentAt: new Date().toISOString(),
    };

    if (!ENDPOINT) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(`${payload.name}\n${payload.email}\n${payload.phone}\n\n${message}`)}`;
      setStatus("ok");
      inquiry.clear();
      return;
    }

    setStatus("sending");
    setError("");
    try {
      let recaptchaToken = "";
      try {
        recaptchaToken = await getRecaptchaToken("contact");
      } catch {
        throw new Error(`Nie udało się uruchomić ochrony antyspamowej (reCAPTCHA). Wyłącz blokowanie skryptów lub napisz na ${site.email}.`);
      }
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, recaptchaToken }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || json?.ok === false) throw new Error(json?.error || `Błąd serwera (${res.status})`);
      setStatus("ok");
      inquiry.clear();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Nieznany błąd");
    }
  }

  if (status === "ok") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-cyan/40 bg-cyan-dim p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-cyan" />
        <h2 className="text-2xl sm:text-3xl">Dziękujemy, zapytanie wysłane</h2>
        <p className="max-w-xl text-body">
          Wycenę z aktualnymi cenami producenta i kosztem wdrożenia przygotujemy zwykle w ciągu jednego dnia roboczego. Jeśli sprawa jest pilna, zadzwoń:{" "}
          <a href={site.phoneHref} className="font-semibold text-cyan">
            {site.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12">
      {/* Lista wyboru programów */}
      <div className="space-y-8 lg:col-span-7">
        {items.length > 0 && (
          <a href="#zapytanie" className="inline-flex items-center gap-2 rounded-pill border border-cyan/50 bg-cyan-dim px-5 py-2.5 font-display text-sm font-semibold text-cyan lg:hidden">
            Wybrano: {items.length} – przejdź do formularza
            <Send className="h-4 w-4" />
          </a>
        )}
        {lines.map((g) => (
          <div key={g.line}>
            <h2 className="text-xl sm:text-2xl">{g.line === "online" ? "Usługi online InsERT" : `Linia InsERT ${g.line}`}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {g.list.map((p) => (
                <li key={p.slug} className="flex items-center gap-3 rounded-3xl border border-line bg-ink-2/60 p-3 pr-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-snow p-1.5">
                    <Image src={p.image} alt={`${p.name} – program InsERT`} width={56} height={56} className="h-full w-full object-contain" unoptimized />
                  </span>
                  <span className="min-w-0 flex-1">
                    <Link href={`/${p.slug}/`} className="block font-display font-semibold text-snow transition hover:text-cyan">
                      {p.name}
                    </Link>
                    <span className="block truncate text-sm text-muted">{p.purpose}</span>
                  </span>
                  <InquiryToggle slug={p.slug} name={p.name} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Zapytanie */}
      <div id="zapytanie" className="scroll-mt-28 lg:sticky lg:top-28 lg:col-span-5">
        <form ref={formRef} onSubmit={onSubmit} onFocusCapture={() => loadRecaptcha().catch(() => {})} className="space-y-6 rounded-3xl border border-line/70 bg-ink-2/70 p-6 sm:p-8">
          <div>
            <h2 className="text-2xl">Twoje zapytanie</h2>
            {items.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-line px-4 py-6 text-center text-body">Zaznacz programy z listy obok. Nic tu nie płacisz – na końcu wyślesz prośbę o wycenę.</p>
            ) : (
              <ul className="mt-4 divide-y divide-line/70 rounded-2xl border border-line">
                {items.map((i) => (
                  <li key={i.slug} className="flex items-center gap-3 px-4 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block font-display font-semibold text-snow">{bySlug.get(i.slug)?.name ?? i.name}</span>
                      <span className="block text-xs text-muted">stanowiska / licencje</span>
                    </span>
                    <span className="inline-flex items-center rounded-pill border border-line">
                      <button type="button" aria-label={`Mniej: ${i.name}`} onClick={() => inquiry.setQty(i.slug, i.qty - 1)} disabled={i.qty <= 1} className="inline-flex h-9 w-9 items-center justify-center text-body transition hover:text-cyan disabled:opacity-40">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span aria-live="polite" className="w-7 text-center font-display font-semibold text-snow">
                        {i.qty}
                      </span>
                      <button type="button" aria-label={`Więcej: ${i.name}`} onClick={() => inquiry.setQty(i.slug, i.qty + 1)} className="inline-flex h-9 w-9 items-center justify-center text-body transition hover:text-cyan">
                        <Plus className="h-4 w-4" />
                      </button>
                    </span>
                    <button type="button" aria-label={`Usuń ${i.name} z zapytania`} onClick={() => inquiry.remove(i.slug)} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:text-red-300">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <fieldset>
            <legend className="font-display font-semibold text-snow">Czego jeszcze potrzebujesz?</legend>
            <div className="mt-3 grid gap-2.5">
              {SERVICES.map((s) => (
                <label key={s.id} className="flex items-start gap-3 text-body">
                  <input name={`svc-${s.id}`} type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-cyan" />
                  <span>{s.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-snow">Twoja sytuacja</span>
            <select name="situation" defaultValue={SITUATIONS[0]} className={cn(inputCls, "appearance-none")}>
              {SITUATIONS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-snow">Imię i nazwisko *</span>
              <input name="name" required autoComplete="name" className={inputCls} placeholder="Jan Kowalski" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-snow">E-mail *</span>
              <input name="email" type="email" required autoComplete="email" className={inputCls} placeholder="jan@firma.pl" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-snow">Telefon</span>
              <input name="phone" type="tel" autoComplete="tel" className={inputCls} placeholder="+48 …" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-snow">Firma</span>
              <input name="company" autoComplete="organization" className={inputCls} placeholder="Nazwa firmy" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-snow">NIP</span>
              <input name="nip" inputMode="numeric" className={inputCls} placeholder="do faktury i wyceny" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-snow">Uwagi</span>
              <textarea name="notes" rows={3} className={cn(inputCls, "resize-y")} placeholder="Np. z jakiego programu przechodzicie, ile osób będzie pracować, kiedy chcecie zacząć." />
            </label>
          </div>

          <label className="flex items-start gap-3 text-sm text-body">
            <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-cyan" />
            <span>
              Wyrażam zgodę na przetwarzanie moich danych w celu przygotowania wyceny. Szczegóły w{" "}
              <Link href="/privacy-policy/" className="text-cyan underline underline-offset-2">
                polityce prywatności
              </Link>
              .
            </span>
          </label>
          {/* honeypot */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

          {status === "error" && (
            <p role="alert" className="flex items-center gap-2 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-cyan px-8 py-4 font-display font-semibold text-ink transition-all hover:bg-cyan-2 hover:shadow-glow disabled:cursor-wait disabled:opacity-70"
          >
            {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Wyślij zapytanie o wycenę
          </button>
          <p className="text-sm text-muted">Bez płatności i bez zobowiązań. Odpowiadamy wyceną z aktualnymi cenami producenta, promocjami i kosztem wdrożenia.</p>
          {RECAPTCHA_SITE_KEY && (
            <p className="text-xs text-muted">
              Formularz chroni Google reCAPTCHA. Obowiązują{" "}
              <a href="https://policies.google.com/privacy?hl=pl" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-cyan">
                Polityka prywatności
              </a>{" "}
              i{" "}
              <a href="https://policies.google.com/terms?hl=pl" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-cyan">
                Warunki korzystania z usługi
              </a>{" "}
              Google.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
