"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const programs = [
  {
    title: "Erasmus+",
    description: "Eğitim, öğretim, gençlik ve spor alanlarında Avrupa deneyimi",
    icon: "🎓",
    color: "from-blue-500 to-blue-600"
  },
  {
    title: "Avrupa Dayanışma Programı",
    description: "Gönüllülük ve dayanışma projeleri ile sosyal etki yaratın",
    icon: "🤝",
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "Gençlik Değişimleri",
    description: "Kültürlerarası öğrenme ve uluslararası gençlik projeleri",
    icon: "✈️",
    color: "from-purple-500 to-pink-500"
  }
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-eurodesk-blue via-blue-700 to-sky-600">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-eurodesk-yellow rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:py-24 lg:py-28 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left: Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-2 text-sm font-medium border border-white/20"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-eurodesk-yellow opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-eurodesk-yellow"></span>
              </span>
              Avrupa Fırsatları • Gençlik Bilgilendirme
            </motion.div>

            <h1 className="mt-8 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Avrupa fırsatları{" "}
              <span className="text-eurodesk-yellow">gençlerle</span>{" "}
              Aydın'da buluşuyor
            </h1>

            <p className="mt-6 text-lg md:text-xl text-blue-100 leading-relaxed max-w-2xl">
              Eurodesk Aydın, Avrupa'da eğitim, gönüllülük ve gençlik projeleri hakkında 
              <strong className="text-white"> ücretsiz ve güvenilir</strong> bilgi sunan 
              gençlik bilgi noktanızdır.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/e-bulten"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-eurodesk-yellow px-8 py-4 text-base font-bold text-eurodesk-blue shadow-lg transition-all hover:shadow-xl hover:scale-105 hover:bg-yellow-400"
              >
                E-Bültene Katıl
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/ekibimiz"
                className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-white bg-white/10 backdrop-blur-sm px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-white hover:text-eurodesk-blue hover:scale-105"
              >
                Ekibimizi Tanı
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </motion.div>

          {/* Right: Program Cards */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="space-y-4"
          >
            {programs.map((program) => (
              <motion.div
                key={program.title}
                variants={{
                  hidden: { opacity: 0, x: 50 },
                  visible: { opacity: 1, x: 0 }
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all hover:shadow-2xl hover:scale-105 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${program.color} flex items-center justify-center text-2xl shadow-lg`}>
                    {program.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-eurodesk-blue transition-colors">
                      {program.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>
                <div className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${program.color} transition-all duration-300 group-hover:w-full`}></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}

