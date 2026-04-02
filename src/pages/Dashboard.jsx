import { useApp } from "../context/AppContext";
import SummaryCards from "../components/dashboard/SummaryCards";
import BalanceTrend from "../components/dashboard/BalanceTrend";
import SpendingBreakdown from "../components/dashboard/SpendingBreakdown";
import RecentTransactions from "../components/dashboard/RecentTransactions";

export default function Dashboard() {
  const { state, dispatch } = useApp();
  const isAdmin = state.role === "admin";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Financial Dashboard</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Your financial overview</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => dispatch({ type: "OPEN_MODAL" })}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            + Add Transaction
          </button>
        )}
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <BalanceTrend />
        </div>
        <SpendingBreakdown />
      </div>

      <RecentTransactions />
    </div>
  );
}
