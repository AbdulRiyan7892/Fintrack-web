import { Pencil, Trash2 } from "lucide-react";
import Card from "../ui/Card";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency, formatDate, humanizeLabel } from "../../utils/formatters";

function TransactionCard({ transaction, onEdit, onDelete }) {
  const { currency } = useAuth();
  const isIncome = transaction.type === "INCOME";

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-[var(--text)]">
            {transaction.title}
          </p>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {formatDate(transaction.transactionDate)} · {humanizeLabel(transaction.paymentMethod)}
          </p>
        </div>

        <p
          className={`num shrink-0 text-base font-semibold ${
            isIncome ? "text-[var(--positive)]" : "text-[var(--negative)]"
          }`}
        >
          {isIncome ? "+" : "-"}
          {formatCurrency(transaction.amount, currency)}
        </p>
      </div>

      {transaction.description && (
        <p className="mt-2 text-xs text-[var(--text-secondary)] line-clamp-2">
          {transaction.description}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3">
        <div className="flex items-center gap-1.5">
          <span className="rounded bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
            {humanizeLabel(transaction.category)}
          </span>
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
              isIncome
                ? "bg-[var(--positive-soft)] text-[var(--positive)]"
                : "bg-[var(--negative-soft)] text-[var(--negative)]"
            }`}
          >
            {isIncome ? "Income" : "Expense"}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onEdit(transaction)}
            aria-label={`Edit ${transaction.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)]"
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(transaction.id)}
            aria-label={`Delete ${transaction.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--negative)] hover:bg-[var(--negative-soft)]"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </Card>
  );
}

export default TransactionCard;
