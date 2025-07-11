export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          {/* Company Info */}
          <div className="flex flex-col sm:items-start items-center space-y-4">
            <h2 className="font-bold text-lg text-gray-900 dark:text-white">
              TechStore
            </h2>
            <div className="space-y-2 text-gray-600 dark:text-gray-400">
              <p className="flex items-center gap-2">
                <span className="text-gray-400">📞</span>
                +54 291 406-6408
              </p>
              <p className="flex items-start gap-2">
                <span className="text-gray-400 mt-0.5">📍</span>
                <span>
                  San Andrés 800
                  <br />
                  Bahia Blanca, Buenos Aires
                  <br />
                  Argentina
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:items-start items-center space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Productos
            </h3>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li>
                <a
                  href="/products"
                  className="hover:text-gray-900 dark:hover:text-white transition-colors duration-200 hover:underline text-inherit"
                >
                  Todos los productos
                </a>
              </li>
              <li>
                <a
                  href="/category?c=placas-de-video&page=1"
                  className="hover:text-gray-900 dark:hover:text-white transition-colors duration-200 hover:underline text-inherit"
                >
                  Placas de video
                </a>
              </li>
              <li>
                <a
                  href="/category?c=procesadores&page=1"
                  className="hover:text-gray-900 dark:hover:text-white transition-colors duration-200 hover:underline text-inherit"
                >
                  Procesadores
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:items-start items-center space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Nosotros
            </h3>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li>
                <a
                  href="/info/aboutUs"
                  className="hover:text-gray-900 dark:hover:text-white transition-colors duration-200 hover:underline text-inherit"
                >
                  Quiénes somos
                </a>
              </li>
              <li>
                <a
                  href="/info/contact"
                  className="hover:text-gray-900 dark:hover:text-white transition-colors duration-200 hover:underline text-inherit"
                >
                  Contacto
                </a>
              </li>
              <li>
                <a
                  href="/info/frequently"
                  className="hover:text-gray-900 dark:hover:text-white transition-colors duration-200 hover:underline text-inherit"
                >
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:items-start items-center space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Seguinos
            </h3>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li>
                <a
                  href="https://instagram.com/gero.momo"
                  className="hover:text-pink-600 dark:hover:text-pink-400 transition-colors duration-200 hover:underline flex items-center gap-2 text-inherit"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>📷</span>
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/xmilianx_"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 hover:underline flex items-center gap-2 text-inherit"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>🐦</span>
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/dcic.uns"
                  className="hover:text-blue-700 dark:hover:text-blue-500 transition-colors duration-200 hover:underline flex items-center gap-2 text-inherit"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>📘</span>
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} TechStore. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
