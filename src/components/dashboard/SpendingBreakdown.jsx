import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../../context/AppContext";
import { getCategoryTotals, shortRupees } from "../../utils/finance";
import { CATEGORY_COLORS } from "../../data/transactions";
import { useMemo } from "react";

export default function SpendingBreakdown() {
  const { state } = useApp();
  const data = useMemo(() => getCategoryTotals(state.transactions), [state.transactions]);
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
      <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">Spending by Category</h3>
      <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">All-time expense breakdown</p>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <ResponsiveContainer width={150} height={150}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2} dataKey="value" strokeWidth={0}>
              {data.map(entry => (
                <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || "#6b7280"} />
              ))}
            </Pie>
            <Tooltip
              formatter={(val) => [shortRupees(val)]}
              contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="flex-1 w-full space-y-2">
          {data.slice(0, 6).map(d => {
            const pct = total > 0 ? (d.value / total * 100) : 0;
            const color = CATEGORY_COLORS[d.name] || "#6b7280";
            return (
              <div key={d.name}>
                <div className="flex justify-between text-xs mb-0.5">
                  <span className="text-gray-600 dark:text-gray-300">{d.name}</span>
                  <span className="text-gray-400 dark:text-gray-500">{pct.toFixed(0)}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
