import { AboutDetailSection } from "@/components/AboutDetailSection";
import { AboutSection } from "@/components/AboutSection";
import { FAQSection } from "@/components/FAQSection";

export const metadata = {
  title: "Hakkımızda | Eurodesk Aydın",
  description: "Eurodesk Aydın hakkında bilgi edinin."
};

export default function AboutPage() {
  return (
    <main className="pt-16">
      <AboutSection />
      <AboutDetailSection />
      <FAQSection />
    </main>
  );
}
