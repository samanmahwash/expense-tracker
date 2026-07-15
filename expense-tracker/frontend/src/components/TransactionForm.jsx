import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { getCategoriesForType } from "../utils/categories";
import { createTransaction, updateTransaction } from "../services/transactionService";

const initialState = {
  title: "",
  amount: "",
  type: "expense",
  category: "",
  description: "",
  date: new Date().toISOString().slice(0, 10),
};

const TransactionForm = ({ editingTransaction, onSuccess, onCancelEdit }) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        title: editingTransaction.title,
        amount: editingTransaction.amount,
        type: editingTransaction.type,
        category: editingTransaction.category,
        description: editingTransaction.description || "",
        date: new Date(editingTransaction.date).toISOString().slice(0, 10),
      });
    } else {
      setFormData(initialState);
    }
  }, [editingTransaction]);

  const categories = getCategoriesForType(formData.type);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "type" ? { category: "" } : {}),
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.amount || Number(formData.amount) <= 0) newErrors.amount = "Amount must be a positive number";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.date) newErrors.date = "Date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = { ...formData, amount: Number(formData.amount) };
      if (editingTransaction) {
        await updateTransaction(editingTransaction._id, payload);
        toast.success("Transaction updated");
      } else {
        await createTransaction(payload);
        toast.success("Transaction added");
      }
      setFormData(initialState);
      onSuccess?.();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card animate-in space-y-4">
      <h3 className="font-semibold text-lg">{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h3>

      <div className="grid grid-cols-2 gap-2">
        {["expense", "income"].map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setFormData((prev) => ({ ...prev, type: t, category: "" }))}
            className={`py-2 rounded-xl text-sm font-medium capitalize transition ${
              formData.type === t
                ? t === "income"
                  ? "bg-income text-white"
                  : "bg-expense text-white"
                : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div>
        <input
          type="text"
          name="title"
          placeholder="Title (e.g. Grocery shopping)"
          value={formData.title}
          onChange={handleChange}
          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 outline-none text-sm focus:ring-2 focus:ring-primary/40"
        />
        {errors.title && <p className="text-xs text-expense mt-1">{errors.title}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <input
            type="number"
            step="0.01"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 outline-none text-sm focus:ring-2 focus:ring-primary/40"
          />
          {errors.amount && <p className="text-xs text-expense mt-1">{errors.amount}</p>}
        </div>
        <div>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 outline-none text-sm focus:ring-2 focus:ring-primary/40"
          />
          {errors.date && <p className="text-xs text-expense mt-1">{errors.date}</p>}
        </div>
      </div>

      <div>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 outline-none text-sm focus:ring-2 focus:ring-primary/40"
        >
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.category && <p className="text-xs text-expense mt-1">{errors.category}</p>}
      </div>

      <textarea
        name="description"
        placeholder="Description (optional)"
        value={formData.description}
        onChange={handleChange}
        rows={2}
        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700 outline-none text-sm resize-none focus:ring-2 focus:ring-primary/40"
      />

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 bg-primary text-white py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-600 transition disabled:opacity-60"
        >
          {submitting ? "Saving..." : editingTransaction ? "Update Transaction" : "Add Transaction"}
        </button>
        {editingTransaction && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TransactionForm;
