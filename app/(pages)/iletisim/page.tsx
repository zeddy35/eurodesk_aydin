import { ContactSection } from "@/components/ContactSection";
import { FAQSection } from "@/components/FAQSection";

export const metadata = {
  title: "İletişim & Konum | Eurodesk Aydın",
  description: "Eurodesk Aydın ile iletişime geçin."
};

export default function ContactPage() {
  return (
    <main className="pt-16">
      <ContactSection />
      <FAQSection />
    </main>
  );
}
