// European opportunities and programs section
"use client";

import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";
import { motion } from "framer-motion";

const opportunities = [
  {
    icon: "📚",
    title: "Erasmus+ Öğrenci Değişimi",
    description: "Avrupa üniversitelerinde 3-12 ay süreyle eğitim alma fırsatı.",
    category: "Eğitim"
  },
  {
    icon: "🎓",
    title: "Erasmus+ Staj Programı",
    description: "Yurtdışında şirketlerde ve organizasyonlarda mesleki deneyim kazanın.",
    category: "Staj"
  },
  {
    icon: "🤝",
    title: "Avrupa Dayanışma Programı",
    description: "2-12 ay süreyle gönüllülük projeleri ve dayanışma faaliyetleri.",
    category: "Gönüllülük"
  },
  {
    icon: "✈️",
    title: "Gençlik Değişimleri",
    description: "5-21 gün arası kültürlerarası öğrenme ve gençlik etkinlikleri.",
    category: "Değişim"
  },
  {
    icon: "💼",
    title: "DiscoverEU",
    description: "18 yaşındaki gençlere ücretsiz Avrupa tren yolculuğu imkanı.",
    category: "Seyahat"
  },
  {
    icon: "🎯",
    title: "Gençlik Projeleri",
    description: "Kendi yerel projenizi Erasmus+ desteğiyle hayata geçirin.",
    category: "Proje"
  }
];

export function OpportunitiesSection() {
  return (
    <AnimatedSection
      id="firsatlar"
      className="bg-gradient-to-br from-gray-50 to-sky-50/30 px-4 py-20 md:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="Avrupa Fırsatları"
          subtitle="Gençler için sunulan çeşitli Avrupa programları ve projeleri hakkında bilgi edinin."
          align="center"
        />

        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {opportunities.map((opportunity, index) => (
            <motion.div
              key={opportunity.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="group relative rounded-2xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute right-4 top-4">
                <span className="rounded-full bg-eurodesk-blue/10 px-2.5 py-1 text-xs font-medium text-eurodesk-blue">
                  {opportunity.category}
                </span>
              </div>
              
              <div className="text-4xl mb-4">{opportunity.icon}</div>
              
              <h3 className="text-lg font-semibold text-gray-900">
                {opportunity.title}
              </h3>
              
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {opportunity.description}
              </p>
              
              <div className="mt-4 flex items-center text-xs font-medium text-eurodesk-blue opacity-0 transition group-hover:opacity-100">
                Daha fazla bilgi →
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 rounded-2xl bg-gradient-to-r from-eurodesk-blue to-sky-600 p-8 text-center text-white shadow-lg">
          <h3 className="text-2xl font-semibold">Hangi fırsat size uygun?</h3>
          <p className="mt-3 text-sky-100">
            Bireysel danışmanlık hizmeti için bizimle iletişime geçin ve size özel fırsatları keşfedin.
          </p>
          <a
            href="/iletisim"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-eurodesk-yellow px-8 py-3 text-sm font-semibold text-eurodesk-blue shadow-md transition hover:shadow-lg hover:brightness-105"
          >
            İletişime Geç
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
