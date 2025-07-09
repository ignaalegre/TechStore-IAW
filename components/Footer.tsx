export default function Footer() {
  return (
    <footer className="border-t-6  py-8 divide-y divide-gray-200 dark:divide-gray-700">
      <div className="max-w-6xl pb-6 mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 text-sm text-gray-600 dark:text-gray-400 sm:text-left text-center">
        <div>
          <h1 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
            TechStore
          </h1>
          <p>+54 291 406-6408</p>
          <p>San Andrés 800</p>
          <p>Bahia Blanca, Buenos Aires, Argentina</p>
        </div>

        <div>
          <h1 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
            Productos
          </h1>
          <ul className="space-y-1 text-muted-foreground">
            <li>
              <a
                href="/products"
                className="hover:underline text-inherit no-underline"
              >
                Todos los productos
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline text-inherit no-underline">
                Ofertas
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline text-inherit no-underline">
                Novedades
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h1 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
            Nosotros
          </h1>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline text-inherit no-underline">
                Quiénes somos
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline text-inherit no-underline">
                Contacto
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline text-inherit no-underline">
                Preguntas frecuentes
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h1 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
            Seguinos
          </h1>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline text-inherit no-underline">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline text-inherit no-underline">
                Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline text-inherit no-underline">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-600 dark:text-gray-300 text-xs">
        © {new Date().getFullYear()} TechStore. Todos los derechos reservados.
      </div>

    </footer>
  );
}
