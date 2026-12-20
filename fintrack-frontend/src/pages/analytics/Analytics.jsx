import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import PageHeader from "../../components/ui/PageHeader";
import AnalyticsSummary from "../../components/analytics/AnalyticsSummary";
import TrendChart from "../../components/analytics/TrendChart";
import CategoryPieChart from "../../components/analytics/CategoryPieChart";
import PaymentBarChart from "../../components/analytics/PaymentBarChart";
import SavingsAreaChart from "../../components/analytics/SavingsAreaChart";

import {
  getTrend,
  getCategoryAnalytics,
  getPaymentAnalytics,
} from "../../api/analyticsApi";
import { useTransactions } from "../../context/TransactionContext";
import { getYearOptions } from "../../utils/formatters";

function Analytics() {
  const { refreshKey } = useTransactions();
  const [year, setYear] = useState(new Date().getFullYear());
  const [trend, setTrend] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [paymentData, setPaymentData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      const [trendRes, categoryRes, paymentRes] = await Promise.all([
        getTrend(year),
        getCategoryAnalytics(year),
        getPaymentAnalytics(year),
      ]);

      const trendData = trendRes.data?.data ?? [];
      setTrend(trendData);
      setCategoryData(categoryRes.data?.data ?? []);
      setPaymentData(paymentRes.data?.data ?? []);

      const totalIncome = trendData.reduce((s, item) => s + Number(item.income ?? 0), 0);
      const totalExpense = trendData.reduce((s, item) => s + Number(item.expense ?? 0), 0);
      const totalSavings = trendData.reduce((s, item) => s + Number(item.savings ?? 0), 0);
      const budgetUsed =
        totalIncome > 0 ? ((totalExpense / totalIncome) * 100).toFixed(1) : "0.0";

      setSummary({ totalIncome, totalExpense, totalSavings, budgetUsed });
    } catch (error) {
      console.error(error);
      toast.error("Failed to load analytics");
    } finally {
      setLoading(false);
    }
  }, [year]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics, refreshKey]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        subtitle={`Yearly financial trends and spending breakdowns for ${year}`}
      >
        <select
          aria-label="Select year"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="kite-input w-auto min-w-[100px]"
        >
          {getYearOptions().map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </PageHeader>

      {loading ? (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--surface)]"
              />
            ))}
          </div>
          <div className="h-80 animate-pulse rounded-lg border border-[var(--border)] bg-[var(--surface)]" />
        </div>
      ) : (
        <>
          <AnalyticsSummary report={summary} />
          <TrendChart data={trend} />
          <div className="grid gap-5 lg:grid-cols-2">
            <CategoryPieChart data={categoryData} />
            <PaymentBarChart data={paymentData} />
          </div>
          <SavingsAreaChart data={trend} />
        </>
      )}
    </div>
  );
}

export default Analytics;
