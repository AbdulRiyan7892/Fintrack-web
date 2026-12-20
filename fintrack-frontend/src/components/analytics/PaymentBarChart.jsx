import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import Card from "../ui/Card";
import { useAuth } from "../../context/AuthContext";
import { formatCompactCurrency, formatCurrency, humanizeLabel } from "../../utils/formatters";

function PaymentBarChart({ data }) {
  const { currency } = useAuth();
  const chartData = (data || []).map((item) => ({
    name: humanizeLabel(item.paymentMethod),
    amount: Number(item.amount ?? 0),
  }));

  return (
    <Card className="flex h-full flex-col">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">
          Spending by Payment Method
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Distribution across payment instruments
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="flex h-[290px] items-center justify-center text-sm text-[var(--text-muted)]">
          No payment data available
        </div>
      ) : (
        <div className="h-[290px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--chart-grid)" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--chart-axis)", fontSize: 11 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--chart-axis)", fontSize: 11 }}
                tickFormatter={(v) => formatCompactCurrency(v, currency)}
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
                formatter={(value) => [formatCurrency(value, currency), "Spent"]}
              />
              <Bar dataKey="amount" fill="#387ed1" radius={[4, 4, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}

export default PaymentBarChart;
