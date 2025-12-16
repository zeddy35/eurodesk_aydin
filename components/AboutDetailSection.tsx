"use client";

import { AnimatedSection } from "./AnimatedSection";
import { motion } from "framer-motion";

const timeline = [
  {
    year: "1990",
    title: "Eurodesk Kuruldu",
    description: "Avrupa Komisyonu desteğiyle Eurodesk ağı kuruldu"
  },
  {
    year: "2000",
    title: "Türkiye Katıldı",
    description: "Türkiye Eurodesk ağına resmi olarak katıldı"
  },
  {
    year: "2020",
    title: "Aydın Merkezi Açıldı",
    description: "Eurodesk Aydın gençlik bilgi merkezi faaliyete geçti"
  },
  {
    year: "2025",
    title: "Aktif Hizmet",
    description: "Binlerce gence ulaşarak Avrupa fırsatlarını tanıtıyoruz"
  }
];

const values = [
  {
    icon: "🎯",
    title: "Misyonumuz",
    description: "Aydın'daki gençlere Avrupa fırsatları hakkında güncel, tarafsız ve ücretsiz bilgi sunarak uluslararası deneyim kapılarını açmak."
  },
  {
    icon: "🌟",
    title: "Vizyonumuz",
    description: "Her gencin Avrupa fırsatlarından haberdar olduğu ve bu fırsatlardan yararlanabildiği bir Aydın oluşturmak."
  },
  {
    icon: "💙",
    title: "Değerlerimiz",
    description: "Şeffaflık, gençlik odaklılık, kapsayıcılık, profesyonellik ve Avrupa değerlerine bağlılık."
  }
];

export function AboutDetailSection() {
  return (
    <div className="space-y-20">
      {/* What is Eurodesk */}
      <AnimatedSection className="bg-gradient-to-br from-gray-50 to-blue-50/30 px-6 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-eurodesk-blue/10 text-eurodesk-blue text-sm font-semibold mb-4">
                Eurodesk Nedir?
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Avrupa'nın en büyük gençlik bilgi ağı
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                <strong>Eurodesk</strong>, 1990 yılında kurulan ve bugün <strong>38 Avrupa ülkesinde</strong> aktif olan, 
                gençlere ve gençlik çalışanlarına Avrupa fırsatları hakkında bilgi sunan resmi bir ağdır.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Avrupa Komisyonu ve Erasmus+ Programı tarafından desteklenen Eurodesk, 
                <strong> tarafsız, güncel ve güvenilir</strong> bilgi kaynağıdır.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Yerel temas noktaları aracılığıyla gençlere eğitim, gönüllülük, iş, değişim 
                ve proje fırsatları hakkında rehberlik eder.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-8 shadow-xl"
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center justify-center text-2xl">
                    🌍
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">38 Ülke</h3>
                    <p className="text-gray-600 text-sm">Avrupa genelinde aktif</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-yellow-500 text-white flex items-center justify-center text-2xl">
                    📍
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">1000+ Merkez</h3>
                    <p className="text-gray-600 text-sm">Yerel bilgi noktaları</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-500 text-white flex items-center justify-center text-2xl">
                    👥
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Milyonlarca Genç</h3>
                    <p className="text-gray-600 text-sm">Bilgilendirilen gençler</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Timeline */}
      <AnimatedSection className="bg-white px-6 py-20 md:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Eurodesk Tarihi
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              30 yılı aşkın deneyimle gençlere hizmet ediyoruz
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-eurodesk-blue/20 hidden md:block"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-eurodesk-blue/10 hover:border-eurodesk-blue/30 transition-all">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-eurodesk-blue to-blue-600 text-white flex items-center justify-center font-bold shadow-lg z-10">
                    {item.year}
                  </div>

                  <div className="flex-1 hidden md:block"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Mission, Vision, Values */}
      <AnimatedSection className="bg-gradient-to-br from-eurodesk-blue to-blue-700 px-6 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Misyon, Vizyon & Değerlerimiz
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
