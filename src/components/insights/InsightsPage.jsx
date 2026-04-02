import { useApp } from "../../context/AppContext";
import { useMemo } from "react";
import { getCategoryTotals, getMonthlyData, calcSummary, shortRupees } from "../../utils/finance";
import { CATEGORY_COLORS } from "../../data/transactions";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function InsightsPage() {
  const { state } = useApp();
  const txns = state.transactions;

  const monthly = useMemo(() => getMonthlyData(txns), [txns]);
  const catTotals = useMemo(() => getCategoryTotals(txns), [txns]);
  const { income, expenses } = useMemo(() => calcSummary(txns), [txns]);

  const cur = monthly[monthly.length - 1];
  const prev = monthly[monthly.length - 2];
  const topCat = catTotals[0];
  const savingsRate = cur && cur.income > 0 ? ((cur.income - cur.expenses) / cur.income * 100).toFixed(1) : 0;
  const expChange = prev && prev.expenses > 0
    ? ((cur.expenses - prev.expenses) / prev.expenses * 100).toFixed(1) : null;

  const total = catTotals.reduce((s, c) => s + c.value, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Insights</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">What your data is telling you</p>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <MetricCard emoji="🏆" label="Top Category" value={topCat?.name ?? "—"} sub={topCat ? shortRupees(topCat.value) : ""} />
        <MetricCard
          emoji={expChange > 0 ? "📈" : "📉"}
          label="Expense Change"
          value={expChange !== null ? `${expChange > 0 ? "+" : ""}${expChange}%` : "—"}
          sub="vs last month"
          valueColor={expChange > 0 ? "text-red-500 dark:text-red-400" : "text-green-600 dark:text-green-400"}
        />
        <MetricCard
          emoji="💰"
          label="Savings Rate"
          value={`${Math.max(0, savingsRate)}%`}
          sub="this month"
          valueColor={savingsRate >= 20 ? "text-green-600 dark:text-green-400" : "text-orange-500"}
        />
        <MetricCard
          emoji="📊"
          label="Avg Monthly Spend"
          value={shortRupees(monthly.length ? monthly.reduce((s, m) => s + m.expenses, 0) / monthly.length : 0)}
          sub={`over ${monthly.length} months`}
        />
      </div>

      {/* Monthly bar chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">Monthly Comparison</h3>
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">Income vs Expenses per month</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthly} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={v => shortRupees(v)} tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <Tooltip
              formatter={(val, name) => [shortRupees(val), name]}
              contentStyle={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 12 }}
            />
            <Bar dataKey="income" name="Income" fill="#22c55e" radius={[4, 4, 0, 0]} maxBarSize={36} />
            <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">Category Breakdown</h3>
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-5">Total spending ranked by category</p>
        <div className="space-y-3">
          {catTotals.map((c, i) => {
            const pct = total > 0 ? (c.value / total * 100) : 0;
            return (
              <div key={c.name} className="flex items-center gap-3">
                <span className="text-sm text-gray-400 dark:text-gray-500 w-4 shrink-0">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700 dark:text-gray-200">{c.name}</span>
                    <div className="flex gap-3">
                      <span className="text-gray-400 dark:text-gray-500">{pct.toFixed(1)}%</span>
                      <span className="font-medium text-gray-800 dark:text-gray-100 tabular-nums">₹{c.value.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: CATEGORY_COLORS[c.name] || "#6b7280" }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
          {catTotals.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-4">No expense data available</p>
          )}
        </div>
      </div>

      {/* Simple observations */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-4">Observations</h3>
        <div className="space-y-3">
          {savingsRate < 20 && cur?.income > 0 && (
            <Observation
              emoji="⚠️"
              title="Low savings this month"
              desc={`You saved only ${Math.max(0, savingsRate)}% of your income. Try to aim for at least 20%.`}
              bg="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800"
            />
          )}
          {savingsRate >= 20 && (
            <Observation
              emoji="✅"
              title="Great savings rate!"
              desc={`You saved ${savingsRate}% of your income this month. Keep it up!`}
              bg="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
            />
          )}
          {topCat && (
            <Observation
              emoji="💸"
              title={`${topCat.name} is your biggest expense`}
              desc={`You've spent ₹${topCat.value.toLocaleString("en-IN")} on ${topCat.name} overall. See if you can reduce it.`}
              bg="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
            />
          )}
          {expChange !== null && expChange > 15 && (
            <Observation
              emoji="📈"
              title="Spending spike!"
              desc={`Your expenses went up by ${expChange}% compared to last month.`}
              bg="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
            />
          )}
          {expChange !== null && expChange < -10 && (
            <Observation
              emoji="🎉"
              title="Reduced spending"
              desc={`Great! You spent ${Math.abs(expChange)}% less than last month.`}
              bg="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
            />
          )}
        </div>
      </div>
    </div>
  );
}

function MetricCard({ emoji, label, value, sub, valueColor = "text-gray-800 dark:text-gray-100" }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-center gap-2 mb-2">
        <span>{emoji}</span>
        <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      </div>
      <p className={`text-lg font-bold ${valueColor}`}>{value}</p>
      {sub && <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{sub}</p>}
    </div>
  );
}

function Observation({ emoji, title, desc, bg }) {
  return (
    <div className={`flex gap-3 p-3 rounded-lg border ${bg}`}>
      <span className="text-lg shrink-0">{emoji}</span>
      <div>
        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{title}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
      </div>
    </div>
  );
}
