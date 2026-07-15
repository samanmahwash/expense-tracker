import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import {
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown,
  FiPieChart as FiPieIcon,
} from "react-icons/fi";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import SummaryCard from "../components/SummaryCard";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import BarChartComponent from "../components/Charts/BarChartComponent";
import PieChartComponent from "../components/Charts/PieChartComponent";
import LineChartComponent from "../components/Charts/LineChartComponent";
import { SkeletonCard, SkeletonChart } from "../components/Loader/Skeleton";
import { getStats } from "../services/statsService";
import useDarkMode from "../hooks/useDarkMode";
import useAuth from "../hooks/useAuth";

const Dashboard = () => {
  const { user } = useAuth();
  const [isDark, setIsDark] = useDarkMode();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const res = await getStats();
      setStats(res.data);
    } catch (err) {
      toast.error("Failed to load statistics");
    } finally {
      setStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats, refreshKey]);

  const handleDataChanged = () => {
    setRefreshKey((k) => k + 1);
    setEditingTransaction(null);
  };

  return (
    <div className="min-h-screen bg-bgLight dark:bg-slate-900 flex">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <div className="flex-1 min-w-0">
        <Navbar
          isDark={isDark}
          setIsDark={setIsDark}
          search={search}
          setSearch={setSearch}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
          <div className="animate-in">
            <h1 className="text-xl font-bold">Hi {user?.name?.split(" ")[0]}, welcome back 👋</h1>
            <p className="text-sm text-slate-400">Here's what's happening with your money today.</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statsLoading ? (
              [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
            ) : (
              <>
                <SummaryCard label="Total Balance" value={stats?.currentBalance} icon={FiDollarSign} tone="primary" />
                <SummaryCard label="Total Income" value={stats?.totalIncome} icon={FiTrendingUp} tone="income" />
                <SummaryCard label="Total Expenses" value={stats?.totalExpenses} icon={FiTrendingDown} tone="expense" />
                <SummaryCard label="Savings" value={stats?.savings} icon={FiPieIcon} tone="slate" />
              </>
            )}
          </div>

          {activeSection === "dashboard" && (
            <>
              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {statsLoading ? (
                  <>
                    <SkeletonChart />
                    <SkeletonChart />
                  </>
                ) : (
                  <>
                    <div className="card animate-in">
                      <h3 className="font-semibold mb-3">Monthly Expenses</h3>
                      <BarChartComponent data={stats?.monthlyExpenseChart} />
                    </div>
                    <div className="card animate-in">
                      <h3 className="font-semibold mb-3">Income vs Expense</h3>
                      <PieChartComponent data={stats?.incomeVsExpense} />
                    </div>
                  </>
                )}
              </div>

              {/* Quick statistics */}
              {!statsLoading && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <QuickStat label="Monthly Income" value={stats?.monthlyIncome} />
                  <QuickStat label="Monthly Expenses" value={stats?.monthlyExpenses} />
                  <QuickStat label="Today's Spending" value={stats?.todaysSpending} />
                  <QuickStat label="Highest Expense" value={stats?.highestExpense} />
                </div>
              )}

              {/* Form + Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-1">
                  <TransactionForm
                    editingTransaction={editingTransaction}
                    onSuccess={handleDataChanged}
                    onCancelEdit={() => setEditingTransaction(null)}
                  />
                </div>
                <div className="lg:col-span-2">
                  <TransactionList
                    search={search}
                    onEdit={setEditingTransaction}
                    refreshKey={refreshKey}
                    onDataChanged={handleDataChanged}
                  />
                </div>
              </div>
            </>
          )}

          {activeSection === "statistics" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="card animate-in">
                  <h3 className="font-semibold mb-3">Balance Over Time</h3>
                  {statsLoading ? <SkeletonChart /> : <LineChartComponent data={stats?.balanceOverTime} />}
                </div>
                <div className="card animate-in">
                  <h3 className="font-semibold mb-3">Income vs Expense</h3>
                  {statsLoading ? <SkeletonChart /> : <PieChartComponent data={stats?.incomeVsExpense} />}
                </div>
              </div>
              <div className="card animate-in">
                <h3 className="font-semibold mb-3">Monthly Expenses</h3>
                {statsLoading ? <SkeletonChart /> : <BarChartComponent data={stats?.monthlyExpenseChart} />}
              </div>
              {!statsLoading && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <QuickStat label="Average Monthly Spending" value={stats?.averageMonthlySpending} />
                  <QuickStat label="Highest Expense" value={stats?.highestExpense} />
                  <QuickStat label="Today's Spending" value={stats?.todaysSpending} />
                </div>
              )}
            </div>
          )}

          {activeSection === "transactions" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-1">
                <TransactionForm
                  editingTransaction={editingTransaction}
                  onSuccess={handleDataChanged}
                  onCancelEdit={() => setEditingTransaction(null)}
                />
              </div>
              <div className="lg:col-span-2">
                <TransactionList
                  search={search}
                  onEdit={setEditingTransaction}
                  refreshKey={refreshKey}
                  onDataChanged={handleDataChanged}
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const QuickStat = ({ label, value }) => (
  <div className="card animate-in !p-4">
    <p className="text-xs text-slate-400">{label}</p>
    <p className="text-lg font-bold mt-1">${Number(value || 0).toFixed(2)}</p>
  </div>
);

export default Dashboard;
