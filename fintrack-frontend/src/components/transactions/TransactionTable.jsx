import { Pencil, Trash2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency, formatDate, humanizeLabel } from "../../utils/formatters";

function TransactionTable({ transactions, onEdit, onDelete }) {
  const { currency } = useAuth();

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] text-left text-sm">
        <thead>
          <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <th className="px-5 py-3">Date</th>
            <th className="px-5 py-3">Transaction</th>
            <th className="px-5 py-3">Category</th>
            <th className="px-5 py-3">Payment</th>
            <th className="px-5 py-3">Type</th>
            <th className="px-5 py-3 text-right">Amount</th>
            <th className="px-5 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border)]">
          {transactions.map((tx) => {
            const isIncome = tx.type === "INCOME";
            return (
              <tr
                key={tx.id}
                className="transition-colors hover:bg-[var(--surface-hover)]"
              >
                <td className="whitespace-nowrap px-5 py-3 text-xs text-[var(--text-secondary)]">
                  {formatDate(tx.transactionDate)}
                </td>

                <td className="px-5 py-3">
                  <div className="font-medium text-[var(--text)]">{tx.title}</div>
                  {tx.description && (
                    <div className="mt-0.5 max-w-xs truncate text-xs text-[var(--text-muted)]">
                      {tx.description}
                    </div>
                  )}
                </td>

                <td className="px-5 py-3">
                  <span className="inline-block rounded bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                    {humanizeLabel(tx.category)}
                  </span>
                </td>

                <td className="whitespace-nowrap px-5 py-3 text-xs text-[var(--text-secondary)]">
                  {humanizeLabel(tx.paymentMethod)}
                </td>

                <td className="px-5 py-3">
                  <span
                    className={`inline-block rounded px-2 py-0.5 text-[11px] font-semibold ${
                      isIncome
                        ? "bg-[var(--positive-soft)] text-[var(--positive)]"
                        : "bg-[var(--negative-soft)] text-[var(--negative)]"
                    }`}
                  >
                    {isIncome ? "Income" : "Expense"}
                  </span>
                </td>

                <td
                  className={`num whitespace-nowrap px-5 py-3 text-right font-semibold ${
                    isIncome ? "text-[var(--positive)]" : "text-[var(--negative)]"
                  }`}
                >
                  {isIncome ? "+" : "-"}
                  {formatCurrency(tx.amount, currency)}
                </td>

                <td className="px-5 py-3">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit(tx)}
                      aria-label={`Edit ${tx.title}`}
                      title="Edit"
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(tx.id)}
                      aria-label={`Delete ${tx.title}`}
                      title="Delete"
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--negative)] transition-colors hover:bg-[var(--negative-soft)]"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
