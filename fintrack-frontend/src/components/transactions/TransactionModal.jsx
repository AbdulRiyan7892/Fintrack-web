import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../ui/Button";
import { createTransaction, updateTransaction } from "../../api/transactionApi";
import { ALL_CATEGORIES, PAYMENT_METHODS, humanizeLabel } from "../../utils/formatters";

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function TransactionModal({
  open,
  onClose,
  transaction,
  onSuccess,
  defaultType = "EXPENSE",
}) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "FOOD",
    paymentMethod: "UPI",
    type: defaultType,
    transactionDate: getTodayIso(),
    description: "",
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;

    if (transaction) {
      setForm({
        title: transaction.title || "",
        amount: transaction.amount ?? "",
        category: transaction.category || "FOOD",
        paymentMethod: transaction.paymentMethod || "UPI",
        type: transaction.type || "EXPENSE",
        transactionDate: (transaction.transactionDate || getTodayIso()).split("T")[0],
        description: transaction.description || "",
      });
    } else {
      setForm({
        title: "",
        amount: "",
        category: defaultType === "INCOME" ? "SALARY" : "FOOD",
        paymentMethod: "UPI",
        type: defaultType,
        transactionDate: getTodayIso(),
        description: "",
      });
    }
  }, [open, transaction, defaultType]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !saving) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, saving, onClose]);

  if (!open) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Please enter a title.");
      return;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      toast.error("Amount must be greater than zero.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      paymentMethod: form.paymentMethod,
      type: form.type,
      transactionDate: form.transactionDate,
      description: form.description.trim(),
    };

    try {
      setSaving(true);
      if (transaction) {
        await updateTransaction(transaction.id, payload);
        toast.success("Transaction updated");
      } else {
        await createTransaction(payload);
        toast.success("Transaction added");
      }
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save transaction");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-modal-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <h2 id="tx-modal-title" className="text-base font-semibold text-[var(--text)]">
            {transaction ? "Edit Transaction" : "Add Transaction"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {/* Segmented Type Toggle */}
          <div className="grid grid-cols-2 gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
            {["EXPENSE", "INCOME"].map((typeVal) => {
              const active = form.type === typeVal;
              return (
                <button
                  key={typeVal}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, type: typeVal }))}
                  className={`h-8 rounded text-xs font-semibold transition-colors ${
                    active
                      ? typeVal === "INCOME"
                        ? "bg-[var(--positive)] text-white"
                        : "bg-[var(--negative)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                  }`}
                >
                  {typeVal === "INCOME" ? "Income" : "Expense"}
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="tx-title"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Title
              </label>
              <input
                id="tx-title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g., Monthly Salary, Grocery Run"
                required
                className="kite-input"
              />
            </div>

            <div>
              <label
                htmlFor="tx-amount"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Amount
              </label>
              <input
                id="tx-amount"
                type="number"
                name="amount"
                step="0.01"
                min="0.01"
                value={form.amount}
                onChange={handleChange}
                placeholder="0.00"
                required
                className="kite-input num"
              />
            </div>

            <div>
              <label
                htmlFor="tx-date"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Date
              </label>
              <input
                id="tx-date"
                type="date"
                name="transactionDate"
                value={form.transactionDate}
                onChange={handleChange}
                required
                className="kite-input"
              />
            </div>

            <div>
              <label
                htmlFor="tx-category"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Category
              </label>
              <select
                id="tx-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="kite-input"
              >
                {ALL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {humanizeLabel(cat)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="tx-payment"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Payment Method
              </label>
              <select
                id="tx-payment"
                name="paymentMethod"
                value={form.paymentMethod}
                onChange={handleChange}
                className="kite-input"
              >
                {PAYMENT_METHODS.map((pm) => (
                  <option key={pm} value={pm}>
                    {humanizeLabel(pm)}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="tx-description"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Notes <span className="text-[var(--text-muted)]">(optional)</span>
              </label>
              <textarea
                id="tx-description"
                name="description"
                rows={2}
                maxLength={500}
                value={form.description}
                onChange={handleChange}
                placeholder="Add any extra details..."
                className="kite-input h-auto py-2 resize-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[var(--border)] pt-4">
            <Button variant="secondary" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {transaction ? "Update" : "Save Transaction"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionModal;
