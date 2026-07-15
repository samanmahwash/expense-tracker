import { FiSearch, FiBell, FiSun, FiMoon, FiMenu } from "react-icons/fi";
import useAuth from "../hooks/useAuth";

const Navbar = ({ isDark, setIsDark, search, setSearch, onMenuClick }) => {
  const { user } = useAuth();
  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 glass rounded-b-2xl px-4 sm:px-6 py-3 flex items-center gap-3">
      <button
        onClick={onMenuClick}
        className="lg:hidden h-9 w-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition"
        aria-label="Toggle menu"
      >
        <FiMenu size={20} />
      </button>

      <div className="hidden sm:flex items-center gap-2 font-bold text-lg text-primary shrink-0">
        <div className="h-8 w-8 rounded-xl bg-primary text-white flex items-center justify-center text-sm">₹</div>
        <span className="hidden md:inline">ExpenseTracker</span>
      </div>

      <div className="flex-1 flex items-center gap-2 bg-white/60 dark:bg-slate-800/60 rounded-xl px-3 py-2 max-w-md">
        <FiSearch className="text-slate-400 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search transactions..."
          className="bg-transparent outline-none text-sm w-full placeholder:text-slate-400"
        />
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <button
          className="relative h-9 w-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          aria-label="Notifications"
        >
          <FiBell size={18} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-expense" />
        </button>

        <button
          onClick={() => setIsDark(!isDark)}
          className="h-9 w-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          aria-label="Toggle dark mode"
        >
          {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        <div className="h-9 w-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold">
          {initials || "U"}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
