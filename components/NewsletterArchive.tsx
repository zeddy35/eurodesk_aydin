"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getNewsletters, getYears, type Newsletter } from "@/data/newsletters";

const newsletters = getNewsletters();
const years = getYears();
const latest = newsletters[0];

export function NewsletterArchive() {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState<number | "all">("all");
  const [isFiltering, setIsFiltering] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsFiltering(false), 280);
    return () => clearTimeout(timer);
  }, [search, year]);

  const filtered = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    return newsletters.filter((item) => {
      const matchesText =
        normalized.length === 0 || item.title.toLowerCase().includes(normalized);
      const matchesYear =
        year === "all" || new Date(item.dateISO).getFullYear() === year;
      return matchesText && matchesYear;
    });
  }, [search, year]);

  return (
    <main className="pt-28 md:pt-32 pb-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-10 flex flex-col gap-4">
          <div className="space-y-2">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200 backdrop-blur">
              <span role="img" aria-label="Arsiv">🗂️</span>
              E-Bülten Arşivi
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
              Aylık E-Bülten PDF Arşivi
            </h1>
            <p className="text-slate-300 max-w-2xl">
              Geçmiş e-bültenlerimize erişin, okuyun veya indirin. Arama ve yıl filtresiyle hızla istediğiniz sayıya ulaşın.
            </p>
          </div>

          {latest && (
            <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-eurodesk-blue/20 via-indigo-800/30 to-slate-900 p-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.15em] text-slate-200">Son Sayı</p>
                  <h2 className="text-2xl font-semibold text-white">{latest.title}</h2>
                  <p className="text-slate-200 text-sm">En güncel bülteni hemen görüntüleyin veya indirin.</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/e-bulten/${latest.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-slate-900 px-5 py-3 text-sm font-semibold shadow-lg transition hover:scale-[1.01] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Görüntüle
                    <span aria-hidden className="text-lg">↗</span>
                  </Link>
                  <Link
                    href={latest.file}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    PDF&apos;yi Aç
                  </Link>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_20%,rgba(255,213,0,0.45),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(0,79,159,0.5),transparent_30%)]" />
            </section>
          )}
        </header>

        <section className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="w-full lg:max-w-md">
            <label className="sr-only" htmlFor="newsletter-search">
              Ay veya yıl ara
            </label>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur focus-within:border-white/40">
              <span className="text-slate-400">🔍</span>
              <input
                id="newsletter-search"
                value={search}
                onChange={(e) => {
                  setIsFiltering(true);
                  setSearch(e.target.value);
                }}
                placeholder="Ay veya yıl ara (ör. 2025)"
                className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <YearChip
              label="Tümü"
              active={year === "all"}
              onClick={() => {
                setIsFiltering(true);
                setYear("all");
              }}
            />
            {years.map((y) => (
              <YearChip
                key={y}
                label={y.toString()}
                active={year === y}
                onClick={() => {
                  setIsFiltering(true);
                  setYear(y);
                }}
              />
            ))}
          </div>
        </section>

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {isFiltering ? (
            Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-36 rounded-2xl border border-white/5 bg-white/5 backdrop-blur animate-pulse"
              />
            ))
          ) : filtered.length === 0 ? (
            <div className="col-span-full rounded-3xl border border-dashed border-white/20 bg-white/5 px-6 py-10 text-center text-slate-200">
              <p className="text-lg font-semibold">Sonuç bulunamadı</p>
              <p className="text-sm text-slate-400">Farklı bir arama yapın veya yılı değiştirin.</p>
            </div>
          ) : (
            filtered.map((item) => <NewsletterCard key={item.id} item={item} />)
          )}
        </section>
      </div>
    </main>
  );
}

function NewsletterCard({ item }: { item: Newsletter }) {
  const formattedYear = new Date(item.dateISO).getFullYear();

  return (
    <Link
      href={`/e-bulten/${item.id}`}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_15px_45px_-25px_rgba(0,0,0,0.8)] backdrop-blur transition-transform duration-300 hover:-translate-y-1 hover:border-white/30"
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-white/10 via-white/0 to-white/5" />
      <div className="relative flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">E-Bülten</p>
          <h3 className="text-xl font-semibold text-white">{item.title}</h3>
          <p className="text-sm text-slate-300">{formattedYear}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-slate-100">
          <span role="img" aria-label="pdf">📄</span>
          PDF
        </span>
      </div>

      <div className="relative mt-6 flex items-center justify-between text-sm text-slate-300">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
          <svg
            aria-hidden
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 text-eurodesk-blue"
          >
            <path
              d="M7 8.5C7 6.567 8.567 5 10.5 5H13a4 4 0 1 1 0 8h-1.25"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 15.5a3.5 3.5 0 1 0 0-7H8.25"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="15.5" r="0.75" fill="currentColor" />
            <circle cx="14" cy="13" r="0.75" fill="currentColor" />
          </svg>
          <span className="font-medium text-slate-100">Görüntüle</span>
        </div>
        <span className="text-xs text-slate-400 transition-colors group-hover:text-white">
          Detaylar ↗
        </span>
      </div>
    </Link>
  );
}

function YearChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        active
          ? "bg-white text-slate-900 shadow-lg"
          : "border border-white/20 bg-white/5 text-slate-200 hover:border-white/50"
      }`}
    >
      {label}
    </button>
  );
}
