import { TeamSection } from "@/components/TeamSection";
import { AboutSection } from "@/components/AboutSection";

export const metadata = {
  title: "Ekibimiz | Eurodesk Aydın",
  description: "Eurodesk Aydın ekibimizi tanıyın."
};

export default function TeamPage() {
  return (
    <main className="pt-16">
      <TeamSection />
      <AboutSection />
    </main>
  );
}
