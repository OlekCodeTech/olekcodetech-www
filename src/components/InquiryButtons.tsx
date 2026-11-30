"use client";

import Link from "next/link";
import { Check, ClipboardList, Plus } from "lucide-react";
import { inquiry, useInquiry } from "@/lib/inquiry";
import { cn } from "@/lib/utils";

const INQUIRY_PATH = "/zapytanie-insert/";

/** Przycisk „Dodaj do zapytania” na podstronie programu InsERT; po dodaniu prowadzi do zapytania. */
export function AddToInquiry({ slug, name, size = "lg", className }: { slug: string; name: string; size?: "md" | "lg"; className?: string }) {
  const items = useInquiry();
  const added = items.some((i) => i.slug === slug);
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-pill font-display font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
    size === "lg" ? "px-8 py-4 text-base" : "px-5 py-2.5 text-sm",
    className,
  );
  if (added) {
    return (
      <Link href={INQUIRY_PATH} className={cn(base, "border border-cyan/60 bg-cyan-dim text-cyan hover:bg-cyan hover:text-ink")}>
        <Check className="h-4 w-4" />
        W zapytaniu – przejdź do wyceny
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => inquiry.add(slug, name)} className={cn(base, "bg-cyan text-ink hover:-translate-y-0.5 hover:bg-cyan-2 hover:shadow-glow")}>
      <Plus className="h-4 w-4" />
      Dodaj do zapytania
    </button>
  );
}

/** Mały przełącznik na kaflu programu (lista wyboru na stronie zapytania). */
export function InquiryToggle({ slug, name }: { slug: string; name: string }) {
  const items = useInquiry();
  const added = items.some((i) => i.slug === slug);
  return (
    <button
      type="button"
      aria-pressed={added}
      aria-label={added ? `Usuń ${name} z zapytania` : `Dodaj ${name} do zapytania`}
      onClick={() => (added ? inquiry.remove(slug) : inquiry.add(slug, name))}
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan",
        added ? "border-cyan bg-cyan text-ink" : "border-line text-body hover:border-cyan hover:text-cyan",
      )}
    >
      {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
    </button>
  );
}

/** Wskaźnik w nagłówku – widoczny tylko, gdy w zapytaniu coś jest. */
export function InquiryIndicator({ className }: { className?: string }) {
  const count = useInquiry().length;
  if (count === 0) return null;
  return (
    <Link
      href={INQUIRY_PATH}
      aria-label={`Zapytanie o programy InsERT – pozycji: ${count}`}
      className={cn("relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan/50 bg-cyan-dim text-cyan transition hover:bg-cyan hover:text-ink", className)}
    >
      <ClipboardList className="h-5 w-5" />
      <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan px-1 font-display text-xs font-bold text-ink">{count}</span>
    </Link>
  );
}
