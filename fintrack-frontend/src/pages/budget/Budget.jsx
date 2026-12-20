import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/ui/PageHeader";
import BudgetCard from "../../components/budget/BudgetCard";
import BudgetModal from "../../components/budget/BudgetModal";

import { getBudgets, deleteBudget } from "../../api/budgetApi";
import { useAuth } from "../../context/AuthContext";
import { useTransactions } from "../../context/TransactionContext";
import { MONTHS, formatCurrency, getYearOptions } from "../../utils/formatters";

function Budget() {
  const { currency } = useAuth();
  const { refreshKey } = useTransactions();
  const [searchParams, setSearchParams] = useSearchParams();

  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [monthFilter, setMonthFilter] = useState("");
  const [yearFilter, setYearFilter] = useState(String(new Date().getFullYear()));
  const [openModal, setOpenModal] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState(null);

  useEffect(() => {
    if (searchParams.get("new")) {
      setSelectedBudget(null);
      setOpenModal(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const loadBudgets = useCallback(async () => {
    try {
      setLoading(true);
      const res =
        monthFilter && yearFilter
          ? await getBudgets(Number(monthFilter), Number(yearFilter))
          : await getBudgets();
      setBudgets(res.data ?? []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load budgets");
    } finally {
      setLoading(false);
    }
  }, [monthFilter, yearFilter]);

  useEffect(() => {
    loadBudgets();
  }, [loadBudgets, refreshKey]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this budget?")) return;
    try {
      await deleteBudget(id);
      toast.success("Budget deleted");
      loadBudgets();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const totals = useMemo(() => {
    const budgeted = budgets.reduce((s, b) => s + Number(b.budgetAmount ?? 0), 0);
    const spent = budgets.reduce((s, b) => s + Number(b.spentAmount ?? 0), 0);
    return { budgeted, spent, remaining: budgeted - spent };
  }, [budgets]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Budgets"
        subtitle="Plan and monitor your monthly category spending limits."
      >
        <div className="flex items-center gap-2">
          <select
            aria-label="Filter budgets by month"
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            className="kite-input w-auto min-w-[130px]"
          >
            <option value="">All Months</option>
            {MONTHS.map((m) => (
              <option key={m.value} value={String(m.value)}>
                {m.label}
              </option>
            ))}
          </select>

          {monthFilter && (
            <select
              aria-label="Filter budgets by year"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="kite-input w-auto min-w-[92px]"
            >
              {getYearOptions().map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
          )}
        </div>

        <Button
          onClick={() => {
            setSelectedBudget(null);
            setOpenModal(true);
          }}
        >
          <Plus size={15} /> Create Budget
        </Button>
      </PageHeader>

      {/* Summary Strip */}
      {!loading && budgets.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-3">
          <Card className="py-3.5 px-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Total Budgeted
            </p>
            <p className="num mt-0.5 text-lg font-semibold text-[var(--text)]">
              {formatCurrency(totals.budgeted, currency)}
            </p>
          </Card>
          <Card className="py-3.5 px-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Total Spent
            </p>
            <p className="num mt-0.5 text-lg font-semibold text-[var(--negative)]">
              {formatCurrency(totals.spent, currency)}
            </p>
          </Card>
          <Card className="py-3.5 px-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              Net Remaining
            </p>
            <p
              className={`num mt-0.5 text-lg font-semibold ${
                totals.remaining >= 0 ? "text-[var(--positive)]" : "text-[var(--negative)]"
              }`}
            >
              {formatCurrency(totals.remaining, currency)}
            </p>
          </Card>
        </div>
      )}

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            />
          ))}
        </div>
      ) : budgets.length === 0 ? (
        <Card className="py-14 text-center">
          <h2 className="text-base font-semibold text-[var(--text)]">
            No budgets created
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Create a monthly spending limit to stay on top of your expenses.
          </p>
          <Button
            size="sm"
            className="mt-4"
            onClick={() => {
              setSelectedBudget(null);
              setOpenModal(true);
            }}
          >
            <Plus size={14} /> Create Budget
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {budgets.map((budget) => (
            <BudgetCard
              key={budget.id}
              budget={budget}
              onEdit={(b) => {
                setSelectedBudget(b);
                setOpenModal(true);
              }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <BudgetModal
        open={openModal}
        budget={selectedBudget}
        onClose={() => {
          setOpenModal(false);
          setSelectedBudget(null);
        }}
        onSuccess={() => {
          setOpenModal(false);
          setSelectedBudget(null);
          loadBudgets();
        }}
      />
    </div>
  );
}

export default Budget;
