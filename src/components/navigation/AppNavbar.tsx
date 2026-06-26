import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

function AppNavbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#0B0F19]/80 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide text-white"
        >
          ⚽ FootWorld
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
          <a href="#features" className="transition hover:text-green-500">
            Features
          </a>

          <a href="#stats" className="transition hover:text-green-500">
            Statistics
          </a>

          <a href="#how-it-works" className="transition hover:text-green-500">
            How It Works
          </a>
        </nav>

        {/* Buttons */}
        <div className="flex gap-3">
          <Button variant="ghost">
            Login
          </Button>

          <Button>
            Create Tournament
          </Button>
        </div>

      </div>
    </header>
  );
}

export default AppNavbar;