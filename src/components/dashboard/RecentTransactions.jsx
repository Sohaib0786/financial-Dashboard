import { useApp } from "../../context/AppContext";
import { shortRupees, formatDate } from "../../utils/finance";

export default function RecentTransactions() {
  const { state, dispatch } = useApp();

  const recent = [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100">Recent Transactions</h3>
        <button
          onClick={() => dispatch({ type: "SET_PAGE", val: "transactions" })}
          className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
        >
          View all →
        </button>
      </div>

      {recent.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-6">No transactions yet</p>
      ) : (
        <div className="space-y-1">
          {recent.map(t => (
            <div key={t.id} className="flex items-center gap-3 py-2 px-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-base shrink-0">
                {t.type === "income" ? "💚" : "🔴"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">{t.description}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">{t.category} · {formatDate(t.date)}</p>
              </div>
              <p className={`text-sm font-semibold shrink-0 ${t.type === "income" ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"}`}>
                {t.type === "income" ? "+" : "-"}{shortRupees(t.amount)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
