import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import Card from "../ui/Card";
import { useAuth } from "../../context/AuthContext";
import { formatCurrency, humanizeLabel } from "../../utils/formatters";

const COLORS = [
  "#ff5722",
  "#387ed1",
  "#2e9e5b",
  "#df514c",
  "#d97706",
  "#7c3aed",
  "#0891b2",
  "#64748b",
];

function CategoryPieChart({ data }) {
  const { currency } = useAuth();
  const chartData = (data || []).map((item) => ({
    name: humanizeLabel(item.category),
    amount: Number(item.amount ?? 0),
  }));

  return (
    <Card className="flex h-full flex-col">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-[var(--text)]">
          Expense by Category
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Share of total spending for the year
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="flex h-[290px] items-center justify-center text-sm text-[var(--text-muted)]">
          No expense data available
        </div>
      ) : (
        <div className="h-[290px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="amount"
                nameKey="name"
                innerRadius={58}
                outerRadius={98}
                paddingAngle={2}
              >
                {chartData.map((entry, idx) => (
                  <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--chart-tooltip-bg)",
                  border: "1px solid var(--chart-tooltip-border)",
                  borderRadius: "6px",
                  color: "var(--text)",
                  fontSize: "12px",
                }}
                formatter={(value) => [formatCurrency(value, currency), "Spent"]}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}

export default CategoryPieChart;
