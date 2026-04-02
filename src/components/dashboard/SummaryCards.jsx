import { useApp } from "../../context/AppContext";
import { calcSummary, shortRupees, getMonthlyData } from "../../utils/finance";
import { useMemo } from "react";

export default function SummaryCards() {
  const { state } = useApp();

  const { income, expenses, balance } = useMemo(() =>
    calcSummary(state.transactions), [state.transactions]);

  const monthly = useMemo(() => getMonthlyData(state.transactions), [state.transactions]);
  const cur = monthly[monthly.length - 1];
  const prev = monthly[monthly.length - 2];

  const expChange = prev && prev.expenses > 0
    ? ((cur.expenses - prev.expenses) / prev.expenses * 100).toFixed(1)
    : null;

  const cards = [
    {
      title: "Total Balance",
      value: shortRupees(balance),
      sub: "Lifetime savings",
      emoji: "🏦",
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Total Income",
      value: shortRupees(income),
      sub: "All time",
      emoji: "📈",
      color: "text-green-600 dark:text-green-400",
      bg: "bg-green-50 dark:bg-green-900/20",
    },
    {
      title: "Total Expenses",
      value: shortRupees(expenses),
      sub: expChange !== null ? `${expChange > 0 ? "+" : ""}${expChange}% vs last month` : "All time",
      emoji: "📉",
      color: "text-red-500 dark:text-red-400",
      bg: "bg-red-50 dark:bg-red-900/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map(c => (
        <div key={c.title} className={`${c.bg} rounded-xl p-5 border border-gray-200 dark:border-gray-700`}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-500 dark:text-gray-400">{c.title}</p>
            <span className="text-xl">{c.emoji}</span>
          </div>
          <p className={`text-2xl font-bold ${c.color}`}>{c.value}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{c.sub}</p>
        </div>
      ))}
    </div>
  );
}
