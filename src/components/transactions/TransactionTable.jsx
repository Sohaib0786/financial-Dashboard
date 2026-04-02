import { useApp } from "../../context/AppContext";
import { formatDate, shortRupees } from "../../utils/finance";
import { useState } from "react";

export default function TransactionTable({ transactions }) {
  const { state, dispatch } = useApp();
  const isAdmin = state.role === "admin";
  const [confirmDel, setConfirmDel] = useState(null);

  function handleDelete(id) {
    if (confirmDel === id) {
      dispatch({ type: "DELETE_TX", val: id });
      setConfirmDel(null);
    } else {
      setConfirmDel(id);
      setTimeout(() => setConfirmDel(null), 2500);
    }
  }

  const cols = [
    { key: "date", label: "Date" },
    { key: "description", label: "Description" },
    { key: "category", label: "Category" },
    { key: "type", label: "Type" },
    { key: "amount", label: "Amount" },
  ];

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-12 text-center">
        <p className="text-4xl mb-3">🔍</p>
        <p className="font-medium text-gray-700 dark:text-gray-200 mb-1">No transactions found</p>
        <p className="text-sm text-gray-400 dark:text-gray-500">Try changing your filters</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
              {cols.map(col => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none"
                  onClick={() => dispatch({ type: "SET_SORT", val: col.key })}
                >
                  {col.label}
                  {state.sortBy === col.key && (
                    <span className="ml-1 text-blue-500">{state.sortDir === "asc" ? "↑" : "↓"}</span>
                  )}
                </th>
              ))}
              {isAdmin && <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {transactions.map(t => (
              <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors group">
                <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs whitespace-nowrap">{formatDate(t.date)}</td>
                <td className="px-4 py-3 font-medium text-gray-800 dark:text-gray-100">{t.description}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                    {t.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    t.type === "income"
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                  }`}>
                    {t.type}
                  </span>
                </td>
                <td className={`px-4 py-3 font-semibold tabular-nums ${
                  t.type === "income" ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
                }`}>
                  {t.type === "income" ? "+" : "-"}₹{t.amount.toLocaleString("en-IN")}
                </td>
                {isAdmin && (
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => dispatch({ type: "OPEN_MODAL", val: t })}
                        className="text-xs text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 px-2 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className={`text-xs px-2 py-1 rounded transition-colors ${
                          confirmDel === t.id
                            ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                            : "text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                        }`}
                      >
                        {confirmDel === t.id ? "Confirm?" : "Delete"}
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden divide-y divide-gray-100 dark:divide-gray-700">
        {transactions.map(t => (
          <div key={t.id} className="flex items-start gap-3 p-4">
            <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${t.type === "income" ? "bg-green-500" : "bg-red-500"}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">{t.description}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{t.category} · {formatDate(t.date)}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <p className={`text-sm font-semibold ${t.type === "income" ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"}`}>
                {t.type === "income" ? "+" : "-"}{shortRupees(t.amount)}
              </p>
              {isAdmin && (
                <div className="flex gap-1">
                  <button onClick={() => dispatch({ type: "OPEN_MODAL", val: t })} className="text-xs text-blue-500 px-1.5 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20">✏️</button>
                  <button onClick={() => handleDelete(t.id)} className="text-xs text-red-400 px-1.5 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20">🗑️</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
        <p className="text-xs text-gray-400 dark:text-gray-500">{transactions.length} transaction{transactions.length !== 1 ? "s" : ""}</p>
      </div>
    </div>
  );
}
