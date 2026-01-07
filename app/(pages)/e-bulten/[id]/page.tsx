import Link from "next/link";
import { notFound } from "next/navigation";
import { findNewsletter } from "@/data/newsletters";
import { NewsletterViewerActions } from "@/components/NewsletterViewerActions";

type ParamsPromise = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: ParamsPromise }) {
  const { id } = await params;
  const newsletter = findNewsletter(id);
  if (!newsletter) {
    return {
      title: "E-Bülten | Eurodesk Aydın",
      description: "Eurodesk Aydın e-bülten arşivinde aradığınız sayfa bulunamadı."
    };
  }

  return {
    title: `${newsletter.title} | E-Bülten | Eurodesk Aydın`,
    description: `${newsletter.title} e-bültenini görüntüleyin, indirin veya paylaşın.`
  };
}

export default async function NewsletterViewerPage({ params }: { params: ParamsPromise }) {
  const { id } = await params;
  const newsletter = findNewsletter(id);

  if (!newsletter) {
    notFound();
  }

  return (
    <main className="pt-28 md:pt-32 pb-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-6xl px-6 space-y-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <Link
              href="/e-bulten"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold transition hover:border-white/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              ← Arşive dön
            </Link>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
              PDF Görüntüleyici
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              {newsletter.title}
            </h1>
            <p className="text-slate-300 text-sm md:text-base">
              E-bülteni sayfa sayfa inceleyin, yeni sekmede açın veya indirin.
            </p>
          </div>

          <NewsletterViewerActions file={newsletter.file} />
        </div>

        <section className="overflow-hidden rounded-3xl border border-white/10 bg-black/30 shadow-[0_25px_80px_-40px_rgba(0,0,0,0.85)] backdrop-blur">
          <iframe
            src={`${newsletter.file}#view=FitH`}
            title={`${newsletter.title} PDF Viewer`}
            className="h-[70vh] w-full"
            loading="lazy"
          />
          <div className="border-t border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-200">
            PDF görünmüyorsa, aşağıdaki bağlantıyı kullanın:
            <Link
              href={newsletter.file}
              target="_blank"
              rel="noreferrer"
              className="ml-2 font-semibold text-white underline-offset-4 hover:underline"
            >
              PDF&apos;yi aç
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
