import { Outlet, Link } from '@tanstack/react-router';

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <ul className="flex justify-center items-center gap-32 text-xl font-semibold">
            <li>
              <Link
                to="/"
                className="text-blue-600 hover:text-blue-800 transition-colors duration-200 px-6 py-3 rounded-lg hover:bg-blue-50"
                activeProps={{ className: 'font-bold underline underline-offset-4 text-blue-800' }}
              >
                ACCUEIL
              </Link>
            </li>
            <li>
              <Link
                to="/primes"
                className="text-blue-600 hover:text-blue-800 transition-colors duration-200 px-6 py-3 rounded-lg hover:bg-blue-50"
                activeProps={{ className: 'font-bold underline underline-offset-4 text-blue-800' }}
              >
                VÉRIFICATEUR
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="mt-10">
        <Outlet />
      </main>
    </div>
  );
}
