import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../ui/Button";
import { createBudget, updateBudget } from "../../api/budgetApi";
import {
  EXPENSE_CATEGORIES,
  MONTHS,
  getYearOptions,
  humanizeLabel,
} from "../../utils/formatters";

function BudgetModal({ open, onClose, budget, onSuccess }) {
  const today = new Date();
  const [form, setForm] = useState({
    category: "FOOD",
    budgetAmount: "",
    month: today.getMonth() + 1,
    year: today.getFullYear(),
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (budget) {
      setForm({
        category: budget.category,
        budgetAmount: budget.budgetAmount,
        month: budget.month,
        year: budget.year,
      });
    } else {
      const now = new Date();
      setForm({
        category: "FOOD",
        budgetAmount: "",
        month: now.getMonth() + 1,
        year: now.getFullYear(),
      });
    }
  }, [open, budget]);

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
    if (!form.budgetAmount || Number(form.budgetAmount) <= 0) {
      toast.error("Budget amount must be greater than zero.");
      return;
    }

    const payload = {
      category: form.category,
      budgetAmount: Number(form.budgetAmount),
      month: Number(form.month),
      year: Number(form.year),
    };

    try {
      setSaving(true);
      if (budget) {
        await updateBudget(budget.id, payload);
        toast.success("Budget updated");
      } else {
        await createBudget(payload);
        toast.success("Budget created");
      }
      onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save budget");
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
      aria-labelledby="budget-modal-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-xl">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <div>
            <h2 id="budget-modal-title" className="text-base font-semibold text-[var(--text)]">
              {budget ? "Edit Budget" : "Create Budget"}
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Set a monthly spending limit for a category.
            </p>
          </div>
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

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label
              htmlFor="budget-category"
              className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
            >
              Category
            </label>
            <select
              id="budget-category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="kite-input"
            >
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {humanizeLabel(cat)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="budget-amount"
              className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
            >
              Monthly Limit
            </label>
            <input
              id="budget-amount"
              type="number"
              name="budgetAmount"
              step="0.01"
              min="1"
              placeholder="e.g., 10000"
              value={form.budgetAmount}
              onChange={handleChange}
              required
              className="kite-input num"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="budget-month"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Month
              </label>
              <select
                id="budget-month"
                name="month"
                value={form.month}
                onChange={handleChange}
                className="kite-input"
              >
                {MONTHS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="budget-year"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Year
              </label>
              <select
                id="budget-year"
                name="year"
                value={form.year}
                onChange={handleChange}
                className="kite-input"
              >
                {getYearOptions().map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[var(--border)] pt-4">
            <Button variant="secondary" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              {budget ? "Update Budget" : "Save Budget"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BudgetModal;
