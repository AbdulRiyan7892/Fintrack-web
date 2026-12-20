import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Bar,
  Cell,
} from "recharts";
import { useAuth } from "../../context/AuthContext";
import { formatCompactCurrency, formatCurrency } from "../../utils/formatters";

const BAR_COLORS = ["#2e9e5b", "#df514c", "#387ed1"];

function IncomeExpenseChart({ report }) {
  const { currency } = useAuth();

  const data = [
    { name: "Income", amount: Number(report?.totalIncome ?? 0) },
    { name: "Expense", amount: Number(report?.totalExpense ?? 0) },
    { name: "Savings", amount: Number(report?.totalSavings ?? 0) },
  ];

  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="32%" margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--chart-grid)" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--chart-axis)", fontSize: 11 }}
            tickFormatter={(val) => formatCompactCurrency(val, currency)}
          />
          <Tooltip
            cursor={{ fill: "var(--surface-hover)" }}
            contentStyle={{
              backgroundColor: "var(--chart-tooltip-bg)",
              border: "1px solid var(--chart-tooltip-border)",
              borderRadius: "6px",
              color: "var(--text)",
              fontSize: "12px",
            }}
            formatter={(value) => [formatCurrency(value, currency), "Amount"]}
          />
          <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
            {data.map((entry, idx) => (
              <Cell key={entry.name} fill={BAR_COLORS[idx]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default IncomeExpenseChart;
