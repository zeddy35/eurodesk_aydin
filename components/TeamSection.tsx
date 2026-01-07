"use client";

import { AnimatedSection } from "./AnimatedSection";
import { motion } from "framer-motion";

interface TeamMember {
  name: string;
  role: string;
  description: string;
  color: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Dilşah Şen",
    role: "Gönüllü",
    description:
      "Gençlerin Avrupa fırsatlarına erişimini destekleyen stratejik çalışmaları koordine eder ve etkinlik planlaması yapar.",
    color: "from-blue-500 to-blue-600"
  },
  {
    name: "Z. Erden Dereli",
    role: "Gönüllü",
    description:
      "EuroDesk Aydın'ın sosyal medya ve websitesini yönetir, dijital içerik üretir.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    name: "Özlem Arıkan",
    role: "Gençlik Bilgi Danışmanı",
    description:
      "Bireysel danışmanlık görüşmeleriyle gençlerin ihtiyaçlarına uygun programları keşfetmesine yardımcı olur.",
    color: "from-purple-500 to-pink-500"
  },
  {
    name: "İrem Coşkun",
    role: "Gönüllü",
    description:
      "Etkinliklerde saha desteği sağlar ve akran bilgilendirme faaliyetlerine aktif katılım gösterir.",
    color: "from-green-500 to-emerald-600"
  },
  {
    name: "Cem Bağçeci",
    role: "Genç Lider",
    description:
      "Genç ekip koordinasyonu sağlar ve liderlik becerileriyle projelere yön verir.",
    color: "from-red-500 to-rose-600"
  },
  {
    name: "Şule Hanım",
    role: "EuroDesk Aydın Koordinatörü",
    description:
      "Gençlerle birebir iletişim kurar ve bilgilendirme materyallerinin hazırlanmasına katkı sağlar.",
    color: "from-pink-500 to-fuchsia-600"
  }
];

export function TeamSection() {
  return (
    <AnimatedSection id="ekibimiz" className="bg-gradient-to-br from-gray-50 to-blue-50/30 px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-eurodesk-blue/10 text-eurodesk-blue text-sm font-semibold mb-4">
            Ekibimiz
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Sizin İçin Buradayız
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Eurodesk Aydın ekibi, gençlerle birlikte üreten ve onların ihtiyaçlarına duyarlı bir şekilde çalışan dinamik bir ekipten oluşur.
          </p>
        </div>

        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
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
          {teamMembers.map((member) => (
            <motion.article
              key={member.name}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Gradient Border Effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${member.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl`}></div>
              
              {/* Avatar */}
              <div className="flex justify-center mb-6">
                <div className={`relative w-24 h-24 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center shadow-lg`}>
                  <span className="text-3xl font-black text-white">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </span>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-eurodesk-yellow rounded-full border-4 border-white flex items-center justify-center">
                    <span className="text-xs">✓</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className={`text-sm font-semibold bg-gradient-to-r ${member.color} bg-clip-text text-transparent mb-4`}>
                  {member.role}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {member.description}
                </p>
              </div>

              {/* Bottom Accent */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl bg-gradient-to-r ${member.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-eurodesk-blue to-blue-700 rounded-3xl p-10 shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ekibimizle Tanışmak İster Misiniz?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Avrupa fırsatları hakkında bilgi almak, danışmanlık hizmeti almak veya etkinliklerimize katılmak için bizimle iletişime geçebilirsiniz.
            </p>
            <a
              href="/iletisim"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-eurodesk-yellow px-8 py-4 text-base font-bold text-eurodesk-blue shadow-lg transition-all hover:shadow-xl hover:scale-105 hover:bg-yellow-400"
            >
              İletişime Geç
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
