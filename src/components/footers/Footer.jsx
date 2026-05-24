const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Top */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800">ZENVY</h2>

            <p className="text-sm text-gray-500 mt-2 max-w-sm">
              Encuentra lugares increíbles de forma simple y moderna.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-12">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">
                Navegación
              </h3>

              <ul className="space-y-2 text-sm text-gray-500">
                <li className="hover:text-emerald-600 cursor-pointer transition">
                  Inicio
                </li>

                <li className="hover:text-emerald-600 cursor-pointer transition">
                  Lugares
                </li>

                <li className="hover:text-emerald-600 cursor-pointer transition">
                  Favoritos
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Legal</h3>

              <ul className="space-y-2 text-sm text-gray-500">
                <li className="hover:text-emerald-600 cursor-pointer transition">
                  Privacidad
                </li>

                <li className="hover:text-emerald-600 cursor-pointer transition">
                  Términos
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 mt-8 pt-5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2026 ZENVY</p>

          <p className="mt-2 md:mt-0">Built with React + Tailwind</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
