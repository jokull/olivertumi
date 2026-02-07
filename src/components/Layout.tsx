import { Outlet, Link } from "react-router-dom";

export function Layout() {
  return (
    <div className="bg-cyan-50 text-black font-serif">
      {/* Fixed book-style border — sits on top of everything */}
      <div className="fixed inset-0 z-50 pointer-events-none">
        {/* Cyan-50 "matting" around all four edges */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-3 md:h-5 bg-cyan-50" />
          <div className="absolute bottom-0 left-0 right-0 h-3 md:h-5 bg-cyan-50" />
          <div className="absolute top-0 left-0 bottom-0 w-3 md:w-5 bg-cyan-50" />
          <div className="absolute top-0 right-0 bottom-0 w-3 md:w-5 bg-cyan-50" />
        </div>
        {/* Thin darker border line */}
        <div className="absolute inset-3 md:inset-5 border border-cyan-700/60" />
      </div>

      {/* Content — padded to sit inside the border */}
      <div className="relative min-h-screen px-4 md:px-6 py-4 md:py-6 bg-white mx-3 md:mx-5 my-3 md:my-5">
        <header>
          <div className="max-w-2xl mx-auto px-6 py-3 flex items-center justify-between">
            <Link
              to="/"
              className="text-base md:text-lg font-semibold tracking-tight"
            >
              Óliver Tumi
            </Link>
            <a
              href="/oliver-tumi-segdu-mer-sogu.pdf"
              download
              className="text-xs md:text-sm px-3 md:px-4 py-1.5 bg-black text-white hover:bg-black/80 transition-colors"
            >
              Sækja PDF
            </a>
          </div>
        </header>
        <main>
          <Outlet />
        </main>
        <footer className="mt-20">
          <div className="max-w-2xl mx-auto px-6 py-8 text-center text-sm">
            <p>&copy; 2011 Óliver Tumi Auðunsson</p>
            <p className="mt-1">
              Teikningar &copy; 2011 Hallur Karl Hinriksson
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
