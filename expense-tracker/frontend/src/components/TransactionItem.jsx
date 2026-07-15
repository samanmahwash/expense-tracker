import {
  FiShoppingBag,
  FiHome,
  FiZap,
  FiTruck,
  FiBookOpen,
  FiHeart,
  FiFilm,
  FiMapPin,
  FiDollarSign,
  FiBriefcase,
  FiTrendingUp,
  FiGift,
  FiTag,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

const iconMap = {
  Food: FiShoppingBag,
  Shopping: FiShoppingBag,
  Bills: FiZap,
  Rent: FiHome,
  Fuel: FiTruck,
  Education: FiBookOpen,
  Health: FiHeart,
  Entertainment: FiFilm,
  Travel: FiMapPin,
  Salary: FiDollarSign,
  Freelancing: FiBriefcase,
  Investment: FiTrendingUp,
  Business: FiBriefcase,
  Bonus: FiGift,
  Other: FiTag,
};

const TransactionItem = ({ transaction, onEdit, onDelete }) => {
  const Icon = iconMap[transaction.category] || FiTag;
  const isIncome = transaction.type === "income";

  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0 group animate-in">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
            isIncome ? "bg-income/10 text-income" : "bg-expense/10 text-expense"
          }`}
        >
          <Icon size={18} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">{transaction.title}</p>
          <p className="text-xs text-slate-400">
            {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className={`text-sm font-semibold ${isIncome ? "text-income" : "text-expense"}`}>
          {isIncome ? "+" : "-"}${Number(transaction.amount).toFixed(2)}
        </span>
        <div className="hidden group-hover:flex items-center gap-1">
          <button
            onClick={() => onEdit(transaction)}
            className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400"
            aria-label="Edit transaction"
          >
            <FiEdit2 size={15} />
          </button>
          <button
            onClick={() => onDelete(transaction)}
            className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-expense/10 text-expense"
            aria-label="Delete transaction"
          >
            <FiTrash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
