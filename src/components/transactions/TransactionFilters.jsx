import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/transactions";
import { getUniqueMonths, getMonthLabel } from "../../utils/finance";
import { useMemo } from "react";

export default function TransactionFilters() {
  const { state, dispatch } = useApp();
  const months = useMemo(() => getUniqueMonths(state.transactions), [state.transactions]);

  const hasFilter = state.search || state.filterType !== "all" || state.filterCategory !== "all" || state.filterMonth !== "all";

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex flex-wrap gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search transactions..."
            value={state.search}
            onChange={e => dispatch({ type: "SET_SEARCH", val: e.target.value })}
            className="w-full pl-8 pr-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Type */}
        <select
          value={state.filterType}
          onChange={e => dispatch({ type: "SET_FILTER_TYPE", val: e.target.value })}
          className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category */}
        <select
          value={state.filterCategory}
          onChange={e => dispatch({ type: "SET_FILTER_CAT", val: e.target.value })}
          className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>

        {/* Month */}
        <select
          value={state.filterMonth}
          onChange={e => dispatch({ type: "SET_FILTER_MONTH", val: e.target.value })}
          className="px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Months</option>
          {months.map(m => <option key={m} value={m}>{getMonthLabel(m)}</option>)}
        </select>

        {/* Clear */}
        {hasFilter && (
          <button
            onClick={() => dispatch({ type: "CLEAR_FILTERS" })}
            className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors"
          >
            Clear ✕
          </button>
        )}
      </div>
    </div>
  );
}
