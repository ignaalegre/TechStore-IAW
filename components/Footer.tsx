export default function Footer() {
  return (
    <footer className=" border-t mt-16 py-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-sm text-gray-600">
        <div>
          <h4 className="font-semibold text-gray-800 mb-2">TechStore</h4>
          <p>Tu tienda online de confianza para hardware y periféricos.</p>
        </div>

        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Productos</h4>
          <ul className="space-y-1">
            <li>
              <a href="/products" className="hover:underline">
                Todos los productos
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Ofertas
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Novedades
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Nosotros</h4>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline">
                Quiénes somos
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contacto
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Preguntas frecuentes
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-800 mb-2">Seguinos</h4>
          <ul className="space-y-1">
            <li>
              <a href="#" className="hover:underline">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-400 text-xs">
        © {new Date().getFullYear()} TechStore. Todos los derechos reservados.
      </div>
    </footer>
  );
}
