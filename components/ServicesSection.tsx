// Services and support section
"use client";

import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";
import { motion } from "framer-motion";

const services = [
  {
    icon: "🗣️",
    title: "Bireysel Danışmanlık",
    description: "Yüz yüze veya çevrimiçi görüşmelerle kişiselleştirilmiş yönlendirme hizmeti.",
    features: [
      "Ücretsiz ve tarafsız bilgi",
      "İhtiyaçlarınıza özel çözümler",
      "Başvuru süreci desteği"
    ]
  },
  {
    icon: "🎤",
    title: "Bilgilendirme Sunumları",
    description: "Okullarda, gençlik merkezlerinde ve etkinliklerde farkındalık sunumları.",
    features: [
      "Etkileşimli ve güncel içerikler",
      "Akran eğitimi yaklaşımı",
      "Grup atölyeleri"
    ]
  },
  {
    icon: "📧",
    title: "E-Bülten ve Duyurular",
    description: "Düzenli olarak güncel fırsatlar, etkinlikler ve son başvuru tarihleri.",
    features: [
      "Haftalık/aylık güncellemeler",
      "Özel etkinlik duyuruları",
      "Başarı hikayeleri"
    ]
  },
  {
    icon: "🌐",
    title: "Çevrimiçi Kaynaklar",
    description: "Avrupa fırsatları hakkında kapsamlı bilgi ve rehberler.",
    features: [
      "Detaylı program bilgileri",
      "Başvuru kılavuzları",
      "SSS ve ipuçları"
    ]
  }
];

export function ServicesSection() {
  return (
    <AnimatedSection
      id="hizmetler"
      className="bg-white px-4 py-20 md:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          title="Hizmetlerimiz"
          subtitle="Eurodesk Aydın olarak gençlere sunduğumuz ücretsiz hizmetler ve destekler."
          align="center"
        />

        <motion.div
          className="mt-12 grid gap-8 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 }
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="rounded-2xl bg-gradient-to-br from-gray-50 to-sky-50/40 p-6 shadow-md transition hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-eurodesk-blue to-sky-600 text-2xl shadow-md">
                  {service.icon}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="mt-4 space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="mt-0.5 text-eurodesk-yellow">●</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 rounded-2xl border-2 border-eurodesk-blue/20 bg-eurodesk-blue/5 p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900">
            Tüm hizmetlerimiz tamamen ücretsizdir!
          </h3>
          <p className="mt-3 text-sm text-gray-700">
            Eurodesk Aydın olarak, gençlerin Avrupa fırsatlarına erişimini desteklemek için çalışıyoruz. 
            Hiçbir hizmetimiz için ücret talep edilmez.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
