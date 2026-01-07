"use client";

import { useState } from "react";
import Link from "next/link";

interface Props {
  file: string;
}

export function NewsletterViewerActions({ file }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = typeof window !== "undefined" ? window.location.href : `${file}`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = url;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Kopyalama hatası", error);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href={file}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-white text-slate-900 px-4 py-3 text-sm font-semibold shadow-lg transition hover:scale-[1.01] hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        PDF&apos;yi yeni sekmede aç
      </Link>

      <Link
        href={file}
        target="_blank"
        rel="noreferrer"
        download
        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        İndir
      </Link>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {copied ? "Kopyalandı" : "Bağlantıyı kopyala"}
      </button>

    </div>
  );
}
