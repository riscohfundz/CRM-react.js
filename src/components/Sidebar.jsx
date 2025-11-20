import { Link, useLocation } from "react-router";

const Sidebar = ({ open, onClose }) => {
  const { pathname } = useLocation();
  const currentYear = new Date ().getFullYear();
  const isActive = (path) => pathname === path ? "bg-slate-700" : "hover:bg-slate-700";

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static z-40 w-64 min-h-screen bg-linear-to-b from-slate-800 to-slate-900 text-white transform transition-transform duration-300 p-6
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Customer Relationship Management</h1>
          <p className="text-sm text-slate-300 mt-1">
            Record . Marketing . Service
          </p>
        </div>

        <nav className="flex-1 space-y-2">
          <Link
            to="/dashboard"
            className={`block py-2 px-3 rounded ${isActive("/dashboard")}`}
          >
            Dashboard
          </Link>

          <Link
            to="/customers"
            className={`block py-2 px-3 rounded ${isActive("/customers")}`}
          >
            Customers
          </Link>

          <Link
            to="/settings"
            className={`block py-2 px-3 rounded ${isActive("/settings")}`}
          >
            Settings
          </Link>
        </nav>

        <div className="text-sm text-slate-300 mt-4">
          &copy; {currentYear} Ridwan Adekunle. All rights reserved.
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
