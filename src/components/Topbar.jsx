import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";

function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
      className="p-2 border rounded"
      aria-label="Toggle theme"
    >
      {theme === "light" ? "🌞" : "🌙"}
    </button>
  );
}

const Topbar = ({ onToggle }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const title =
    pathname === "/dashboard"
      ? "Dashboard"
      : pathname === "/customers"
      ? "Customers"
      : pathname.includes("/customers/")
      ? "Customer Details"
      : pathname === "/settings"
      ? "Settings"
      : pathname.replace("/", "").toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="bg-white/60 dark:bg-slate-900/60 backdrop-blur sticky top-0 z-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          {/*Mobile menu button*/}
          <button onClick={onToggle} className="md:hidden px-2 py-1 border rounded">
            ☰
          </button>

          <h2 className="text-lg font-semibold">{title}</h2>
        </div>

        <div className="flex items-center gap-4">
          {/* Top links */}
          <nav className="hidden sm:flex gap-3">
            <Link to="/customers" className="text-sm hover:underline">
              Customers
            </Link>

            <Link to="/settings" className="text-sm hover:underline">
              Settings
            </Link>
          </nav>

          {/*Theme button*/}
          <ThemeToggle />

          {/*Logout button*/}
          <button
            onClick={handleLogout}
            className="px-3 py-1 rounded bg-red-500 text-white text-sm hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
