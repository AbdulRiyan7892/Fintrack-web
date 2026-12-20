import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import Card from "../ui/Card";
import { useAuth } from "../../context/AuthContext";
import { formatCompactCurrency, formatCurrency } from "../../utils/formatters";

function TrendChart({ data }) {
  const { currency } = useAuth();

  const chartData = (data || []).map((item) => ({
    ...item,
    shortMonth: item.month ? String(item.month).slice(0, 3) : "",
    income: Number(item.income ?? 0),
    expense: Number(item.expense ?? 0),
    savings: Number(item.savings ?? 0),
  }));

  return (
    <Card>
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">
          Income vs Expense vs Savings
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Month-by-month trend across the selected year
        </p>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--chart-grid)" />
            <XAxis
              dataKey="shortMonth"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--chart-axis)", fontSize: 11 }}
              tickFormatter={(v) => formatCompactCurrency(v, currency)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--chart-tooltip-bg)",
                border: "1px solid var(--chart-tooltip-border)",
                borderRadius: "6px",
                color: "var(--text)",
                fontSize: "12px",
              }}
              formatter={(value, name) => [formatCurrency(value, currency), name]}
            />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Line
              type="monotone"
              dataKey="income"
              stroke="#2e9e5b"
              strokeWidth={2.2}
              dot={{ r: 2.5 }}
              activeDot={{ r: 5 }}
              name="Income"
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#df514c"
              strokeWidth={2.2}
              dot={{ r: 2.5 }}
              activeDot={{ r: 5 }}
              name="Expense"
            />
            <Line
              type="monotone"
              dataKey="savings"
              stroke="#387ed1"
              strokeWidth={2.2}
              dot={{ r: 2.5 }}
              activeDot={{ r: 5 }}
              name="Savings"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export default TrendChart;
