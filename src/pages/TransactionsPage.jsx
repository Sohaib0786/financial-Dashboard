import { useApp } from "../context/AppContext";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionTable from "../components/transactions/TransactionTable";
import { useMemo } from "react";
import { calcSummary, shortRupees } from "../utils/finance";

function exportCSV(transactions) {
  const rows = [
    ["Date", "Description", "Category", "Type", "Amount"],
    ...transactions.map(t => [t.date, t.description, t.category, t.type, t.amount]),
  ];
  const csv = rows.map(r => r.join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "transactions.csv";
  a.click();
}

export default function TransactionsPage() {
  const { state, dispatch, getFiltered } = useApp();
  const isAdmin = state.role === "admin";
  const filtered = useMemo(() => getFiltered(), [getFiltered]);
  const { income, expenses } = useMemo(() => calcSummary(filtered), [filtered]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Transactions</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">All your income and expenses</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportCSV(filtered)}
            className="px-3 py-2 border border-gray-200 dark:border-gray-600 text-sm text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Export CSV
          </button>
          {isAdmin && (
            <button
              onClick={() => dispatch({ type: "OPEN_MODAL" })}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              + Add
            </button>
          )}
        </div>
      </div>

      {/* Quick summary for filtered results */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">Income</p>
          <p className="text-sm font-semibold text-green-600 dark:text-green-400">{shortRupees(income)}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">Expenses</p>
          <p className="text-sm font-semibold text-red-500 dark:text-red-400">{shortRupees(expenses)}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">Net</p>
          <p className={`text-sm font-semibold ${income - expenses >= 0 ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"}`}>
            {shortRupees(income - expenses)}
          </p>
        </div>
      </div>

      <TransactionFilters />
      <TransactionTable transactions={filtered} />
    </div>
  );
}
