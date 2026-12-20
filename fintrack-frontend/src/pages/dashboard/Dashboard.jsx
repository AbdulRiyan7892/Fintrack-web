import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Activity,
  Plus,
  ArrowRight,
  CreditCard,
  Tag,
  Percent,
} from "lucide-react";
import toast from "react-hot-toast";

import StatCard from "../../components/dashboard/StatCard";
import QuickActions from "../../components/dashboard/QuickAction";
import IncomeExpenseChart from "../../components/charts/IncomeExpenseChart";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";

import { getMonthlyReport } from "../../api/reportApi";
import { useAuth } from "../../context/AuthContext";
import { useTransactions } from "../../context/TransactionContext";
import {
  MONTHS,
  formatCurrency,
  formatDate,
  getYearOptions,
  humanizeLabel,
} from "../../utils/formatters";

function Dashboard() {
  const navigate = useNavigate();
  const { user, currency } = useAuth();
  const { refreshKey } = useTransactions();

  const today = new Date();
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getMonthlyReport(selectedMonth, selectedYear);
      setDashboard(res.data?.data ?? null);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load dashboard summary");
      setDashboard(null);
    } finally {
      setLoading(false);
    }
  }, [selectedMonth, selectedYear]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard, refreshKey]);

  const totalIncome = Number(dashboard?.totalIncome ?? 0);
  const totalExpense = Number(dashboard?.totalExpense ?? 0);
  const totalSavings = Number(dashboard?.totalSavings ?? 0);
  const avgDailyExpense = Number(dashboard?.averageDailyExpense ?? 0);
  const savingsRate =
    totalIncome > 0 ? ((totalSavings / totalIncome) * 100).toFixed(1) : "0.0";
  const recentTransactions = dashboard?.transactions?.slice(0, 6) ?? [];

  const firstName = user?.name ? user.name.trim().split(" ")[0] : null;
  const monthLabel =
    MONTHS.find((m) => m.value === selectedMonth)?.label || "";

  return (
    <div className="space-y-6">
      {/* Header + Period Selector */}
      <PageHeader
        title={firstName ? `Hi, ${firstName}` : "Overview"}
        subtitle={`Financial summary for ${monthLabel} ${selectedYear}`}
      >
        <div className="flex items-center gap-2">
          <select
            aria-label="Select month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="kite-input w-auto min-w-[130px]"
          >
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Select year"
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="kite-input w-auto min-w-[92px]"
          >
            {getYearOptions().map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <Button onClick={() => navigate("/transactions?new=expense")}>
          <Plus size={15} />
          Add Transaction
        </Button>
      </PageHeader>

      {loading ? (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--surface)]"
              />
            ))}
          </div>
          <div className="h-72 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--surface)]" />
        </div>
      ) : (
        <>
          {/* KPI Row */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Income"
              value={formatCurrency(totalIncome, currency)}
              subtitle={`${monthLabel} inflow`}
              valueClass="text-[var(--positive)]"
              iconBg="bg-[var(--positive-soft)] text-[var(--positive)]"
              icon={<TrendingUp size={15} />}
            />

            <StatCard
              title="Expense"
              value={formatCurrency(totalExpense, currency)}
              subtitle={`${monthLabel} outflow`}
              valueClass="text-[var(--negative)]"
              iconBg="bg-[var(--negative-soft)] text-[var(--negative)]"
              icon={<TrendingDown size={15} />}
            />

            <StatCard
              title="Net Savings"
              value={formatCurrency(totalSavings, currency)}
              subtitle={totalSavings >= 0 ? "Positive cash flow" : "Deficit this month"}
              valueClass={
                totalSavings >= 0 ? "text-[var(--accent)]" : "text-[var(--negative)]"
              }
              iconBg="bg-[var(--accent-soft)] text-[var(--accent)]"
              icon={<Wallet size={15} />}
            />

            <StatCard
              title="Avg Daily Spend"
              value={formatCurrency(avgDailyExpense, currency)}
              subtitle="Per day in month"
              icon={<Activity size={15} />}
            />
          </div>

          {/* Insights Strip */}
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="flex items-center gap-3.5 py-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--negative-soft)] text-[var(--negative)]">
                <Tag size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Top Expense Category
                </p>
                <p className="truncate text-base font-semibold text-[var(--text)]">
                  {humanizeLabel(dashboard?.topExpenseCategory)}
                </p>
              </div>
            </Card>

            <Card className="flex items-center gap-3.5 py-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
                <CreditCard size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Preferred Payment
                </p>
                <p className="truncate text-base font-semibold text-[var(--text)]">
                  {humanizeLabel(dashboard?.topPaymentMethod)}
                </p>
              </div>
            </Card>

            <Card className="flex items-center gap-3.5 py-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--positive-soft)] text-[var(--positive)]">
                <Percent size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Savings Rate
                </p>
                <p className="num text-base font-semibold text-[var(--text)]">
                  {savingsRate}%
                </p>
              </div>
            </Card>
          </div>

          {/* Chart + Quick Actions */}
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-[var(--text)]">
                    Cash Flow Overview
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    Income vs Expense vs Savings — {monthLabel} {selectedYear}
                  </p>
                </div>
                <button
                  onClick={() => navigate("/analytics")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                >
                  Analytics <ArrowRight size={13} />
                </button>
              </div>
              <IncomeExpenseChart report={dashboard} />
            </Card>

            <QuickActions />
          </div>

          {/* Recent Transactions */}
          <Card padding={false} className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
              <div>
                <h2 className="text-sm font-semibold text-[var(--text)]">
                  Recent Transactions
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Latest entries in {monthLabel} {selectedYear}
                </p>
              </div>
              <button
                onClick={() => navigate("/transactions")}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
              >
                View all <ArrowRight size={13} />
              </button>
            </div>

            {recentTransactions.length === 0 ? (
              <div className="px-5 py-12 text-center">
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  No transactions recorded for {monthLabel} {selectedYear}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Add an income or expense entry to see your summary here.
                </p>
                <Button
                  size="sm"
                  className="mt-4"
                  onClick={() => navigate("/transactions?new=expense")}
                >
                  <Plus size={14} /> Add Transaction
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <th className="px-5 py-2.5">Date</th>
                      <th className="px-5 py-2.5">Title</th>
                      <th className="px-5 py-2.5">Category</th>
                      <th className="px-5 py-2.5">Payment</th>
                      <th className="px-5 py-2.5 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {recentTransactions.map((tx) => {
                      const isIncome = tx.type === "INCOME";
                      return (
                        <tr
                          key={tx.id}
                          className="transition-colors hover:bg-[var(--surface-hover)]"
                        >
                          <td className="whitespace-nowrap px-5 py-3 text-xs text-[var(--text-secondary)]">
                            {formatDate(tx.transactionDate)}
                          </td>
                          <td className="px-5 py-3 font-medium text-[var(--text)]">
                            {tx.title}
                          </td>
                          <td className="px-5 py-3">
                            <span className="inline-block rounded bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                              {humanizeLabel(tx.category)}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-xs text-[var(--text-secondary)]">
                            {humanizeLabel(tx.paymentMethod)}
                          </td>
                          <td
                            className={`num whitespace-nowrap px-5 py-3 text-right font-semibold ${
                              isIncome ? "text-[var(--positive)]" : "text-[var(--negative)]"
                            }`}
                          >
                            {isIncome ? "+" : "-"}
                            {formatCurrency(tx.amount, currency)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}

export default Dashboard;
