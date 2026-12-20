import { useNavigate } from "react-router-dom";
import { ArrowDownLeft, ArrowUpRight, FileText, Wallet } from "lucide-react";
import Card from "../ui/Card";

export default function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      label: "Add Income",
      desc: "Record salary, business, or returns",
      icon: ArrowDownLeft,
      color: "text-[var(--positive)] bg-[var(--positive-soft)]",
      to: "/transactions?new=income",
    },
    {
      label: "Add Expense",
      desc: "Log bills, food, travel, or shopping",
      icon: ArrowUpRight,
      color: "text-[var(--negative)] bg-[var(--negative-soft)]",
      to: "/transactions?new=expense",
    },
    {
      label: "Create Budget",
      desc: "Set a monthly category spending cap",
      icon: Wallet,
      color: "text-[var(--accent)] bg-[var(--accent-soft)]",
      to: "/budget?new=true",
    },
    {
      label: "Monthly Report",
      desc: "Download PDF, Excel, or email summary",
      icon: FileText,
      color: "text-[var(--brand)] bg-[var(--brand-soft)]",
      to: "/reports",
    },
  ];

  return (
    <Card className="flex h-full flex-col">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">Quick Actions</h2>
        <p className="text-xs text-[var(--text-muted)]">Jump straight to common tasks</p>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        {actions.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.to)}
              className="flex items-center gap-3 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-left transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${item.color}`}
              >
                <Icon size={16} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-[var(--text)]">
                  {item.label}
                </span>
                <span className="block truncate text-[11px] text-[var(--text-muted)]">
                  {item.desc}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
