// Footer with Eurodesk Aydın attribution and simple links
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-gray-50 px-4 py-6 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-sm text-gray-600 md:flex-row md:items-center">
        <div>
          <p>
            Bu sayfa Eurodesk Aydın temas noktası tarafından hazırlanmıştır.
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Eurodesk, Avrupa gençlik fırsatları hakkında ücretsiz ve güvenilir
            bilgi sunan bir Avrupa gençlik bilgi ağıdır.
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 md:items-end">
          <div className="flex gap-4 text-xs text-gray-600">
            <a href="/e-bulten" className="hover:text-eurodesk-blue">
              E-Bülten
            </a>
            <a href="#" className="hover:text-eurodesk-blue">
              Gizlilik Politikası
            </a>
            <a href="#" className="hover:text-eurodesk-blue">
              Çerezler
            </a>
          </div>
          <p className="text-xs text-gray-500">
            © {year} Eurodesk Aydın
          </p>
        </div>
      </div>
    </footer>
  );
}

