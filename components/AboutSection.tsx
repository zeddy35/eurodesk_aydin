// About section explaining Eurodesk Aydın and its services
import { AnimatedSection } from "./AnimatedSection";
import { SectionHeader } from "./SectionHeader";

export function AboutSection() {
  return (
    <AnimatedSection
      id="hakkimizda"
      className="bg-gray-50 px-4 py-20 md:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start">
        <div className="md:w-1/2">
          <SectionHeader
            title="Eurodesk Aydın Hakkında"
            subtitle={
              <>
                Eurodesk, Avrupa çapında gençlere ve gençlerle çalışanlara{" "}
                Avrupa fırsatları hakkında güncel, ücretsiz ve güvenilir bilgi
                sunan bir gençlik bilgisi ağıdır.
              </>
            }
          />
          <p className="mt-6 text-gray-700 leading-relaxed">
            Eurodesk Aydın temas noktası olarak, Erasmus+, Avrupa Dayanışma
            Programı ve diğer Avrupa gençlik programları hakkında bilgi almak
            isteyen gençlere rehberlik ediyoruz. Okullarda, gençlik
            merkezlerinde ve çevrimiçi ortamda düzenlediğimiz bilgilendirme
            çalışmalarıyla, Avrupa&apos;daki öğrenme ve gönüllülük fırsatlarını
            daha erişilebilir hâle getiriyoruz.
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Sunulan tüm hizmetler ücretsizdir; sağladığımız bilgiler tarafsız,
            güncel ve güvenilir resmi kaynaklara dayanmaktadır.
          </p>
        </div>

        <div className="md:w-1/2">
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <div className="border-l-4 hover: border-eurodesk-blue bg-eurodesk-blue/5 p-4 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900">
                Kime hitap ediyoruz?
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
                <li>15-30 yaş arasındaki gençler</li>
                <li>Gençlik çalışanları ve gençlik alanında çalışan kurumlar</li>
                <li>Okullar, üniversiteler ve gençlik merkezleri</li>
              </ul>
            </div>

            <div className="mt-5 border-l-4 border-eurodesk-yellow bg-eurodesk-yellow/5 p-4 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900">
                Neler sunuyoruz?
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
                <li>Avrupa fırsatları hakkında bireysel danışmanlık</li>
                <li>Okullarda ve kurumlarda bilgilendirme sunumları</li>
                <li>Etkinlikler, çağrılar ve proje duyuruları</li>
                <li>Başvuru süreçlerine yönelik yönlendirme ve bilgilendirme</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

