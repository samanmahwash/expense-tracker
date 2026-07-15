import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import TransactionItem from "./TransactionItem";
import ConfirmModal from "./Modal/ConfirmModal";
import EmptyState from "./EmptyState";
import { SkeletonRow } from "./Loader/Skeleton";
import { getTransactions, deleteTransaction } from "../services/transactionService";
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../utils/categories";

const TransactionList = ({ search, onEdit, refreshKey, onDataChanged }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pendingDelete, setPendingDelete] = useState(null);

  const allCategories = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES].filter(
    (v, i, arr) => arr.indexOf(v) === i
  );

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getTransactions({
        search: search || undefined,
        type: typeFilter || undefined,
        category: categoryFilter || undefined,
        sort,
        page,
        limit: 8,
      });
      setTransactions(res.data);
      setTotalPages(res.totalPages || 1);
    } catch (err) {
      toast.error("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  }, [search, typeFilter, categoryFilter, sort, page]);

  useEffect(() => {
    setPage(1);
  }, [search, typeFilter, categoryFilter, sort]);

  useEffect(() => {
    fetchData();
  }, [fetchData, refreshKey]);

  const confirmDelete = async () => {
    try {
      await deleteTransaction(pendingDelete._id);
      toast.success("Transaction deleted");
      setPendingDelete(null);
      fetchData();
      onDataChanged?.();
    } catch (err) {
      toast.error("Failed to delete transaction");
    }
  };

  return (
    <div className="card animate-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h3 className="font-semibold text-lg">Transaction History</h3>
        <div className="flex flex-wrap gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-700 outline-none"
          >
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-700 outline-none"
          >
            <option value="">All Categories</option>
            {allCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-700 outline-none"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="highest">Highest Amount</option>
            <option value="lowest">Lowest Amount</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div>
          {[...Array(5)].map((_, i) => (
            <SkeletonRow key={i} />
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <EmptyState title="No transactions found" subtitle="Try adjusting your search or filters." />
      ) : (
        <div>
          {transactions.map((t) => (
            <TransactionItem key={t._id} transaction={t} onEdit={onEdit} onDelete={setPendingDelete} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-600 disabled:opacity-40"
          >
            <FiChevronLeft size={16} />
          </button>
          <span className="text-xs text-slate-400">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="h-8 w-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-600 disabled:opacity-40"
          >
            <FiChevronRight size={16} />
          </button>
        </div>
      )}

      <ConfirmModal
        isOpen={!!pendingDelete}
        title="Delete this transaction?"
        message={`"${pendingDelete?.title}" will be permanently removed.`}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
};

export default TransactionList;
