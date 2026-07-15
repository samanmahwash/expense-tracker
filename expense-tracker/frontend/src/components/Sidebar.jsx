import { FiGrid, FiPieChart, FiList, FiLogOut, FiX } from "react-icons/fi";
import useAuth from "../hooks/useAuth";

const navItems = [
  { label: "Dashboard", icon: FiGrid, id: "dashboard" },
  { label: "Statistics", icon: FiPieChart, id: "statistics" },
  { label: "Transactions", icon: FiList, id: "transactions" },
];

const Sidebar = ({ isOpen, onClose, activeSection, setActiveSection }) => {
  const { logout, user } = useAuth();

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 z-50 lg:z-10 bg-white dark:bg-slate-800 shadow-soft dark:shadow-softDark transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } flex flex-col`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2 font-bold text-lg text-primary">
            <div className="h-8 w-8 rounded-xl bg-primary text-white flex items-center justify-center text-sm">₹</div>
            ExpenseTracker
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400" aria-label="Close menu">
            <FiX size={20} />
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-2">
          {navItems.map(({ label, icon: Icon, id }) => (
            <button
              key={id}
              onClick={() => {
                setActiveSection(id);
                onClose();
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                activeSection === id
                  ? "bg-primary text-white shadow-soft"
                  : "text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        <div className="px-3 pb-5">
          <div className="card !shadow-none !p-3 mb-3 bg-slate-50 dark:bg-slate-700/40">
            <p className="text-xs text-slate-400">Signed in as</p>
            <p className="text-sm font-medium truncate">{user?.name}</p>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-expense hover:bg-expense/10 transition"
          >
            <FiLogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
