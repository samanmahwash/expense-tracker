const mongoose = require("mongoose");

const INCOME_CATEGORIES = [
  "Salary",
  "Freelancing",
  "Investment",
  "Business",
  "Bonus",
  "Other",
];

const EXPENSE_CATEGORIES = [
  "Food",
  "Shopping",
  "Bills",
  "Rent",
  "Fuel",
  "Education",
  "Health",
  "Entertainment",
  "Travel",
  "Other",
];

const TransactionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 100,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      validate: {
        validator: (value) => value > 0,
        message: "Amount must be a positive number",
      },
    },
    type: {
      type: String,
      required: [true, "Type is required"],
      enum: {
        values: ["income", "expense"],
        message: "Type must be either 'income' or 'expense'",
      },
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      validate: {
        validator: function (value) {
          if (this.type === "income") return INCOME_CATEGORIES.includes(value);
          if (this.type === "expense") return EXPENSE_CATEGORIES.includes(value);
          return false;
        },
        message: "Invalid category for the selected transaction type",
      },
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Speeds up the common "list my transactions sorted by date" query
TransactionSchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model("Transaction", TransactionSchema);
module.exports.INCOME_CATEGORIES = INCOME_CATEGORIES;
module.exports.EXPENSE_CATEGORIES = EXPENSE_CATEGORIES;
