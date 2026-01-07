// Frequently Asked Questions section
"use client";

import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";
import { motion } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    question: "Eurodesk hizmetleri ücretli mi?",
    answer: "Hayır, Eurodesk Aydın'ın sunduğu tüm bilgilendirme ve danışmanlık hizmetleri tamamen ücretsizdir. Sağladığımız bilgiler tarafsız ve güvenilir kaynaklara dayanmaktadır."
  },
  {
    question: "Hangi yaş grubuna hitap ediyorsunuz?",
    answer: "Öncelikli olarak 15-30 yaş arasındaki gençlere hitap ediyoruz. Aynı zamanda gençlik çalışanları, öğretmenler ve gençlerle çalışan kurumlara da hizmet sunuyoruz."
  },
  {
    question: "Erasmus+ sadece öğrenciler için mi?",
    answer: "Hayır, Erasmus+ çok geniş bir programdır. Öğrenciler, stajyerler, gençler, gençlik çalışanları, yetişkinler ve mesleki eğitim alanındaki kişiler için farklı fırsatlar sunar."
  },
  {
    question: "Gönüllülük programlarına nasıl başvurabilirim?",
    answer: "Avrupa Dayanışma Programı (ESC) için başvuru sürecinde size rehberlik edebiliriz. İlgilendiğiniz projeleri bulmanıza ve başvuru formlarını doldurmanıza yardımcı oluruz."
  },
  {
    question: "Yurtdışına gitmek için dil bilmek şart mı?",
    answer: "Temel İngilizce bilgisi faydalı olsa da, birçok program dil desteği sunar veya dil öğrenmeyi destekler. Bazı projeler kendi dilinizde de gerçekleştirilebilir."
  },
  {
    question: "Maddi durumum fırsatlardan yararlanmama engel olur mu?",
    answer: "Hayır, Erasmus+ ve Avrupa Dayanışma Programı gibi programlar maddi destek sağlar. Seyahat, konaklama ve yaşam giderleri karşılanır."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <AnimatedSection
      id="sss"
      className="bg-gray-50 px-4 py-20 md:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          title="Sıkça Sorulan Sorular"
          subtitle="Avrupa fırsatları hakkında merak ettikleriniz ve sık sorulan sorular."
          align="center"
        />

        <motion.div
          className="mt-10 space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="rounded-xl bg-white shadow-md overflow-hidden transition hover:shadow-lg"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between p-5 text-left transition hover:bg-gray-50"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <span
                  className={`flex-shrink-0 text-eurodesk-blue transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 pt-2 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <p className="text-sm text-gray-600">
            Başka sorularınız mı var?{" "}
            <a
              href="/iletisim"
              className="font-semibold text-eurodesk-blue hover:underline"
            >
              Bizimle iletişime geçin
            </a>
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
