import { Pencil, Trash2 } from "lucide-react";
import Card from "../ui/Card";
import { useAuth } from "../../context/AuthContext";
import { MONTHS, formatCurrency, humanizeLabel } from "../../utils/formatters";

function BudgetCard({ budget, onEdit, onDelete }) {
  const { currency } = useAuth();
  const spent = Number(budget.spentAmount ?? 0);
  const limit = Number(budget.budgetAmount ?? 0);
  const rawPercent = limit > 0 ? (spent / limit) * 100 : 0;
  const clampedPercent = Math.min(rawPercent, 100);
  const diff = limit - spent;

  const status =
    rawPercent >= 100 ? "Exceeded" : rawPercent >= 75 ? "Warning" : "Healthy";

  const barColor =
    rawPercent >= 100
      ? "bg-[var(--negative)]"
      : rawPercent >= 75
      ? "bg-[var(--warning)]"
      : "bg-[var(--positive)]";

  const badgeClass =
    rawPercent >= 100
      ? "bg-[var(--negative-soft)] text-[var(--negative)]"
      : rawPercent >= 75
      ? "bg-[var(--warning-soft)] text-[var(--warning)]"
      : "bg-[var(--positive-soft)] text-[var(--positive)]";

  const monthName = MONTHS.find((m) => m.value === budget.month)?.short || budget.month;

  return (
    <Card className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[var(--text)]">
            {humanizeLabel(budget.category)}
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {monthName} {budget.year}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(budget)}
            aria-label={`Edit ${budget.category} budget`}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(budget.id)}
            aria-label={`Delete ${budget.category} budget`}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--negative)] hover:bg-[var(--negative-soft)]"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between text-xs">
          <span className="text-[var(--text-secondary)]">
            Spent{" "}
            <strong className="num font-semibold text-[var(--text)]">
              {formatCurrency(spent, currency)}
            </strong>
          </span>
          <span className="text-[var(--text-muted)]">
            of{" "}
            <span className="num font-medium text-[var(--text-secondary)]">
              {formatCurrency(limit, currency)}
            </span>
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
            style={{ width: `${clampedPercent}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs">
        <span className="num font-medium text-[var(--text-secondary)]">
          {diff >= 0
            ? `${formatCurrency(diff, currency)} left`
            : `${formatCurrency(Math.abs(diff), currency)} over`}
        </span>
        <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${badgeClass}`}>
          {status} · {rawPercent.toFixed(0)}%
        </span>
      </div>
    </Card>
  );
}

export default BudgetCard;
