import { AppProvider, useApp } from "./context/AppContext";
import Sidebar from "./components/layout/Sidebar";
import Dashboard from "./pages/Dashboard";
import TransactionsPage from "./pages/TransactionsPage";
import InsightsPage from "./components/insights/InsightsPage";
import TransactionModal from "./components/transactions/TransactionModal";

function Layout() {
  const { state } = useApp();

  function renderPage() {
    if (state.page === "transactions") return <TransactionsPage />;
    if (state.page === "insights") return <InsightsPage />;
    return <Dashboard />;
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex">
      <Sidebar />
      <main className="flex-1 p-4 sm:p-6 pt-16 lg:pt-6 min-w-0">
        <div className="max-w-5xl mx-auto">
          {renderPage()}
        </div>
      </main>
      <TransactionModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Layout />
    </AppProvider>
  );
}
