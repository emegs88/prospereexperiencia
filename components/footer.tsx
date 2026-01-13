import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-prospere-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="text-xl font-bold text-prospere-white mb-2">
              PROSPERE
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Camarote Prospere | Allianz Parque
            </p>
            <p className="text-xs text-gray-500">
              Onde grandes negócios encontram grandes experiências.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-prospere-white mb-4">
              Navegação
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/projeto"
                  className="text-sm text-gray-400 hover:text-prospere-white transition-colors"
                >
                  O Projeto
                </Link>
              </li>
              <li>
                <Link
                  href="/agenda"
                  className="text-sm text-gray-400 hover:text-prospere-white transition-colors"
                >
                  Agenda 2026
                </Link>
              </li>
              <li>
                <Link
                  href="/videos"
                  className="text-sm text-gray-400 hover:text-prospere-white transition-colors"
                >
                  Vídeos
                </Link>
              </li>
              <li>
                <Link
                  href="/monetizacao"
                  className="text-sm text-gray-400 hover:text-prospere-white transition-colors"
                >
                  Monetização
                </Link>
              </li>
              <li>
                <Link
                  href="/parceiros"
                  className="text-sm text-gray-400 hover:text-prospere-white transition-colors"
                >
                  Parceiros
                </Link>
              </li>
            </ul>
          </div>

          {/* Hub */}
          <div>
            <h3 className="text-sm font-semibold text-prospere-white mb-4">
              Prospere Hub
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/hub/consorcios"
                  className="text-sm text-gray-400 hover:text-prospere-white transition-colors"
                >
                  Consórcios
                </Link>
              </li>
              <li>
                <Link
                  href="/hub/imoveis"
                  className="text-sm text-gray-400 hover:text-prospere-white transition-colors"
                >
                  Imóveis
                </Link>
              </li>
              <li>
                <Link
                  href="/hub/esportes"
                  className="text-sm text-gray-400 hover:text-prospere-white transition-colors"
                >
                  Esportes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-prospere-white mb-4">
              Contato
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Setor: Leste | 3º andar</li>
              <li>Capacidade: 21 lugares</li>
              <li>Área: 39m²</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© 2026 Prospere. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
