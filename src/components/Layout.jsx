
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Layout({ children, sidebarOpen, setSidebarOpen }) {
  return (
    <div className="min-h-screen flex">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <Topbar onToggle={() => setSidebarOpen(s => !s)} />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
