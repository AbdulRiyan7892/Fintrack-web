import { useLocation, useNavigate, Link } from "react-router-dom";
import { Menu, Moon, PanelLeftClose, PanelLeftOpen, Plus, Sun } from "lucide-react";
import { useSidebar } from "../context/SidebarContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { getInitials } from "../utils/formatters";
import Button from "../components/ui/Button";

const PAGE_TITLES = {
  "/dashboard": "Dashboard",
  "/transactions": "Transactions",
  "/budget": "Budgets",
  "/analytics": "Analytics",
  "/reports": "Reports",
  "/settings": "Settings",
};

export default function Navbar() {
  const { collapsed, toggleSidebar, toggleMobile } = useSidebar();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { user, currency } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const currentTitle = PAGE_TITLES[location.pathname] || "FinTrack";

  return (
    <header className="sticky top-0 z-20 flex h-[var(--navbar-height)] items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 sm:px-6">
      {/* Left controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleMobile}
          aria-label="Open navigation menu"
          className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)] lg:hidden"
        >
          <Menu size={18} />
        </button>

        <button
          onClick={toggleSidebar}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden h-8 w-8 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)] lg:flex"
        >
          {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
        </button>

        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-[var(--text)]">{currentTitle}</span>
          <span className="hidden rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-[var(--text-muted)] sm:inline-block">
            {currency}
          </span>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          onClick={() => navigate("/transactions?new=expense")}
          className="hidden sm:inline-flex"
        >
          <Plus size={14} />
          Add Entry
        </Button>

        <button
          onClick={toggleTheme}
          aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
        >
          {resolvedTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <Link
          to="/settings"
          title={user?.name || "Account Settings"}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xs font-semibold text-[var(--accent)] ring-1 ring-[var(--accent)]/20 transition-opacity hover:opacity-85"
        >
          {getInitials(user?.name)}
        </Link>
      </div>
    </header>
  );
}
