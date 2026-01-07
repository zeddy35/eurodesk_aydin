"use client";

import { FormEvent, useState } from "react";
import { AnimatedSection } from "./AnimatedSection";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: "📧",
    title: "Düzenli Güncellemeler",
    description: "Haftalık veya aylık Avrupa fırsatları ve etkinlik duyuruları"
  },
  {
    icon: "🎯",
    title: "Özel İçerikler",
    description: "Size özel başarı hikayeleri, ipuçları ve rehberler"
  },
  {
    icon: "⚡",
    title: "İlk Öğrenen Siz Olun",
    description: "Yeni açılan çağrılar ve son başvuru tarihleri"
  },
  {
    icon: "🎁",
    title: "Özel Etkinlikler",
    description: "E-bülten abonelerine özel atölyeler ve bilgilendirmeler"
  }
];

export function NewsletterSection() {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <AnimatedSection id="e-bulten" className="bg-gradient-to-br from-eurodesk-blue to-blue-700 px-6 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm font-semibold mb-4 border border-white/30">
              📬 E-Bülten
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Avrupa Fırsatlarını Kaçırmayın!
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Eurodesk Aydın e-bültenimize kaydolun ve Avrupa gençlik programları hakkında 
              en güncel bilgilere ulaşın.
            </p>
          </motion.div>
        </div>

        {/* Benefits Grid */}
        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all"
            >
              <div className="text-4xl mb-3">{benefit.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-blue-100">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="newsletter-name"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Ad Soyad <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="newsletter-name"
                    name="name"
                    type="text"
                    className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 focus:border-eurodesk-blue focus:outline-none focus:ring-2 focus:ring-eurodesk-blue/20 transition-all"
                    placeholder="Adınız ve soyadınız"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="newsletter-email"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    E-posta Adresi <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 focus:border-eurodesk-blue focus:outline-none focus:ring-2 focus:ring-eurodesk-blue/20 transition-all"
                    placeholder="ornek@eposta.com"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="newsletter-age"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Yaş Aralığı
                  </label>
                  <select
                    id="newsletter-age"
                    name="ageRange"
                    className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 focus:border-eurodesk-blue focus:outline-none focus:ring-2 focus:ring-eurodesk-blue/20 transition-all"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Seçiniz
                    </option>
                    <option value="15-18">15–18 yaş</option>
                    <option value="19-24">19–24 yaş</option>
                    <option value="25-30">25–30 yaş</option>
                    <option value="30+">30+ yaş</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="newsletter-interests"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    İlgi Alanı
                  </label>
                  <select
                    id="newsletter-interests"
                    name="interests"
                    className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 focus:border-eurodesk-blue focus:outline-none focus:ring-2 focus:ring-eurodesk-blue/20 transition-all"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Seçiniz
                    </option>
                    <option value="erasmus">Erasmus+ Eğitim</option>
                    <option value="esc">Gönüllülük</option>
                    <option value="youth-exchange">Gençlik Değişimleri</option>
                    <option value="all">Hepsi</option>
                  </select>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="newsletter-consent"
                  name="consent"
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-eurodesk-blue focus:ring-eurodesk-blue"
                  required
                />
                <label htmlFor="newsletter-consent" className="text-sm text-gray-600">
                  <span className="text-red-500">*</span> E-bülten almayı kabul ediyorum ve 
                  kişisel verilerimin işlenmesine onay veriyorum.
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-eurodesk-blue to-blue-700 px-10 py-4 text-base font-bold text-white shadow-lg transition-all hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Kaydediliyor...
                  </>
                ) : (
                  <>
                    E-Bültene Katıl
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500">
                * E-bültenimiz ayda 1-2 kez gönderilir. İstediğiniz zaman abonelikten çıkabilirsiniz.
              </p>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Kaydınız Tamamlandı! 🎉
              </h3>
              <p className="text-gray-600 mb-2">
                Eurodesk Aydın e-bültenimize hoş geldiniz!
              </p>
              <p className="text-sm text-gray-500">
                İlk bültenimizi yakında e-posta adresinize göndereceğiz.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
