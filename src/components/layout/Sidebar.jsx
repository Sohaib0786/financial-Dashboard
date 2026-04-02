import { useApp } from "../../context/AppContext";
import { useState } from "react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "transactions", label: "Transactions", icon: "💳" },
  { id: "insights", label: "Insights", icon: "💡" },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const Content = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">💰 FinTrack</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Personal Finance</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => { dispatch({ type: "SET_PAGE", val: item.id }); setMobileOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition-colors ${
              state.page === item.id
                ? "bg-blue-50 text-blue-600 font-medium dark:bg-blue-900/30 dark:text-blue-400"
                : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Role switch */}
      <div className="px-3 pb-3">
        <p className="text-xs text-gray-400 dark:text-gray-500 px-2 mb-2 uppercase tracking-wide">Role</p>
        <div className="flex rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600">
          {["admin", "viewer"].map(r => (
            <button
              key={r}
              onClick={() => dispatch({ type: "SET_ROLE", val: r })}
              className={`flex-1 py-2 text-xs font-medium capitalize transition-colors ${
                state.role === r
                  ? "bg-blue-600 text-white"
                  : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        {state.role === "viewer" && (
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1.5 px-1">Read-only mode</p>
        )}
      </div>

      {/* Dark mode */}
      <div className="px-3 pb-5 border-t border-gray-200 dark:border-gray-700 pt-3">
        <button
          onClick={() => dispatch({ type: "TOGGLE_DARK" })}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
        >
          <span>{state.darkMode ? "☀️" : "🌙"}</span>
          <span>{state.darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-bold text-blue-600 dark:text-blue-400">💰 FinTrack</h1>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="relative w-60 bg-white dark:bg-gray-800 h-full shadow-xl">
            <Content />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-screen sticky top-0">
        <Content />
      </aside>
    </>
  );
}
