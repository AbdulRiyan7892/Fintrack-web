import Card from "../ui/Card";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency, humanizeLabel } from "../../utils/formatters";

function Metric({ title, value, valueClass = "text-[var(--text)]" }) {
  return (
    <Card className="py-4">
      <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
        {title}
      </p>
      <p className={`num mt-1.5 text-xl font-semibold tracking-tight ${valueClass}`}>
        {value}
      </p>
    </Card>
  );
}

function ReportSummary({ report }) {
  const { currency } = useAuth();
  if (!report) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Metric
        title="Income"
        value={formatCurrency(report.totalIncome, currency)}
        valueClass="text-[var(--positive)]"
      />
      <Metric
        title="Expense"
        value={formatCurrency(report.totalExpense, currency)}
        valueClass="text-[var(--negative)]"
      />
      <Metric
        title="Net Savings"
        value={formatCurrency(report.totalSavings, currency)}
        valueClass={
          Number(report.totalSavings ?? 0) >= 0
            ? "text-[var(--accent)]"
            : "text-[var(--negative)]"
        }
      />
      <Metric
        title="Highest Expense"
        value={formatCurrency(report.highestExpense, currency)}
        valueClass="text-[var(--brand)]"
      />
      <Metric
        title="Avg Daily Spend"
        value={formatCurrency(report.averageDailyExpense, currency)}
      />
      <Metric
        title="Top Category"
        value={humanizeLabel(report.topExpenseCategory)}
      />
      <Metric
        title="Top Payment Method"
        value={humanizeLabel(report.topPaymentMethod)}
      />
      <Metric title="Report Period" value={report.month || "—"} />
    </div>
  );
}

export default ReportSummary;
