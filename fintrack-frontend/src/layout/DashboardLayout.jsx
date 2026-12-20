import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router-dom";

export default function DashboardLayout() {
  const { collapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Sidebar />

      <div
        className={`flex min-h-screen flex-col transition-[padding-left] duration-200 ${
          collapsed ? "lg:pl-[68px]" : "lg:pl-[232px]"
        }`}
      >
        <Navbar />

        <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
