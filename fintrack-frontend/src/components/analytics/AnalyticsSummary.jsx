import Card from "../ui/Card";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency } from "../../utils/formatters";

function SummaryCard({ title, value, valueClass }) {
  return (
    <Card className="py-4">
      <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
        {title}
      </p>
      <p className={`num mt-1.5 text-2xl font-semibold tracking-tight ${valueClass}`}>
        {value}
      </p>
    </Card>
  );
}

function AnalyticsSummary({ report }) {
  const { currency } = useAuth();
  if (!report) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SummaryCard
        title="Annual Income"
        value={formatCurrency(report.totalIncome, currency)}
        valueClass="text-[var(--positive)]"
      />
      <SummaryCard
        title="Annual Expense"
        value={formatCurrency(report.totalExpense, currency)}
        valueClass="text-[var(--negative)]"
      />
      <SummaryCard
        title="Annual Savings"
        value={formatCurrency(report.totalSavings, currency)}
        valueClass={
          report.totalSavings >= 0 ? "text-[var(--accent)]" : "text-[var(--negative)]"
        }
      />
      <SummaryCard
        title="Expense Ratio"
        value={`${report.budgetUsed}%`}
        valueClass="text-[var(--brand)]"
      />
    </div>
  );
}

export default AnalyticsSummary;
