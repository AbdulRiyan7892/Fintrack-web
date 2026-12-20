import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import Card from "../ui/Card";
import { useAuth } from "../../context/AuthContext";
import { formatCompactCurrency, formatCurrency } from "../../utils/formatters";

function SavingsAreaChart({ data }) {
  const { currency } = useAuth();
  const chartData = (data || []).map((item) => ({
    shortMonth: item.month ? String(item.month).slice(0, 3) : "",
    savings: Number(item.savings ?? 0),
  }));

  return (
    <Card>
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">
          Monthly Savings Trend
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Net savings trajectory throughout the year
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="flex h-[260px] items-center justify-center text-sm text-[var(--text-muted)]">
          No savings data available
        </div>
      ) : (
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="kiteSavingsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#387ed1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#387ed1" stopOpacity={0.01} />
                </linearGradient>
              </defs>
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
                formatter={(value) => [formatCurrency(value, currency), "Savings"]}
              />
              <Area
                type="monotone"
                dataKey="savings"
                stroke="#387ed1"
                strokeWidth={2.2}
                fill="url(#kiteSavingsFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}

export default SavingsAreaChart;
