export type Newsletter = {
  id: string;
  title: string;
  dateISO: string;
  file: string;
};

const items: Newsletter[] = [
  {
    id: "2025-12",
    title: "Aralık 2025",
    dateISO: "2025-12-01",
    file: "/ebulten/2025-12-e-bulten.pdf"
  },
  {
    id: "2025-11",
    title: "Kasım 2025",
    dateISO: "2025-11-01",
    file: "/ebulten/2025-11-e-bulten.pdf"
  }
];

const newsletters = [...items].sort(
  (a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime()
);

export function getNewsletters() {
  return newsletters;
}

export function findNewsletter(id: string) {
  return newsletters.find((item) => item.id === id);
}

export function getYears() {
  const years = Array.from(
    new Set(newsletters.map((item) => new Date(item.dateISO).getFullYear()))
  );
  return years.sort((a, b) => b - a);
}

export function searchNewsletters(query: string, year?: number | "all") {
  const normalized = query.trim().toLowerCase();
  return newsletters.filter((item) => {
    const matchText = item.title.toLowerCase().includes(normalized);
    const matchYear =
      year === undefined || year === "all"
        ? true
        : new Date(item.dateISO).getFullYear() === year;
    return matchText && matchYear;
  });
}
