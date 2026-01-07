import { Hero } from "@/components/Hero";
import { TrustSection } from "@/components/TrustSection";
import { OpportunitiesSection } from "@/components/OpportunitiesSection";
import { ServicesSection } from "@/components/ServicesSection";

export default function HomePage() {
  return (
    <main className="pt-16">
      <Hero />
      <TrustSection />
      <OpportunitiesSection />
      <ServicesSection />
    </main>
  );
}

