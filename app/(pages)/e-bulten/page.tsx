import { NewsletterSection } from "@/components/NewsletterSection";
import { OpportunitiesSection } from "@/components/OpportunitiesSection";

export const metadata = {
  title: "E-Bülten | Eurodesk Aydın",
  description: "Eurodesk Aydın e-bültenimize kayıt olun."
};

export default function NewsletterPage() {
  return (
    <main className="pt-16">
      <NewsletterSection />
      <OpportunitiesSection />
    </main>
  );
}
