import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  PieChart,
  FileText,
  Settings,
  X,
} from "lucide-react";
import { useSidebar } from "../context/SidebarContext";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/common/Logo";
import { getInitials } from "../utils/formatters";

const menus = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { title: "Transactions", icon: ArrowLeftRight, path: "/transactions" },
  { title: "Budgets", icon: Wallet, path: "/budget" },
  { title: "Analytics", icon: PieChart, path: "/analytics" },
  { title: "Reports", icon: FileText, path: "/reports" },
  { title: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const { collapsed, mobileOpen, closeMobile } = useSidebar();
  const { user } = useAuth();

  const renderContent = (isMobile = false) => {
    const isCompact = !isMobile && collapsed;

    return (
      <div className="flex h-full flex-col justify-between bg-[var(--surface)] border-r border-[var(--border)]">
        <div>
          {/* Brand Header */}
          <div className="flex h-[var(--navbar-height)] items-center justify-between border-b border-[var(--border)] px-4">
            <Link
              to="/dashboard"
              onClick={closeMobile}
              className="flex items-center overflow-hidden"
            >
              <Logo compact={isCompact} showTagline={false} />
            </Link>
            {isMobile && (
              <button
                onClick={closeMobile}
                aria-label="Close navigation menu"
                className="rounded-md p-1.5 text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Nav Links */}
          <nav className="mt-3 space-y-0.5 px-2.5" aria-label="Main navigation">
            {menus.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMobile}
                  title={isCompact ? item.title : undefined}
                  className={({ isActive }) =>
                    `relative flex items-center gap-3 rounded-md px-3 py-2 text-[13.5px] font-medium transition-colors ${
                      isCompact ? "justify-center px-2" : ""
                    } ${
                      isActive
                        ? "bg-[var(--brand-soft)] text-[var(--brand)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-[var(--brand)]"
                        />
                      )}
                      <Icon size={17} strokeWidth={isActive ? 2.2 : 1.8} className="shrink-0" />
                      {!isCompact && <span className="truncate">{item.title}</span>}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Footer */}
        <div className="border-t border-[var(--border)] p-3">
          <Link
            to="/settings"
            onClick={closeMobile}
            className={`flex items-center gap-2.5 rounded-md p-1.5 transition-colors hover:bg-[var(--surface-hover)] ${
              isCompact ? "justify-center" : ""
            }`}
            title={user?.name || "Account Settings"}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xs font-semibold text-[var(--accent)]">
              {getInitials(user?.name)}
            </div>
            {!isCompact && (
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-semibold text-[var(--text)]">
                  {user?.name || "My Account"}
                </div>
                <div className="truncate text-[11px] text-[var(--text-muted)]">
                  {user?.email || "Manage settings"}
                </div>
              </div>
            )}
          </Link>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        className="fixed inset-y-0 left-0 z-30 hidden transition-[width] duration-200 lg:block"
        style={{
          width: collapsed ? "var(--sidebar-collapsed)" : "var(--sidebar-width)",
        }}
      >
        {renderContent(false)}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-64 max-w-[82vw]">
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
