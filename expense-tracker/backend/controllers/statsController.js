const Transaction = require("../models/Transaction");

// @desc    Get dashboard statistics for logged in user
// @route   GET /api/stats
// @access  Private
exports.getStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const transactions = await Transaction.find({ userId }).sort({ date: -1 });

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    let totalIncome = 0;
    let totalExpenses = 0;
    let monthlyIncome = 0;
    let monthlyExpenses = 0;
    let todaysSpending = 0;
    let highestExpense = 0;

    const monthlyExpenseMap = {}; // "YYYY-MM" -> total expense
    const monthlyBalanceMap = {}; // "YYYY-MM" -> net for that month

    for (const t of transactions) {
      const amount = t.amount;
      const txDate = new Date(t.date);
      const monthKey = `${txDate.getFullYear()}-${String(txDate.getMonth() + 1).padStart(2, "0")}`;

      if (t.type === "income") {
        totalIncome += amount;
        if (txDate >= startOfMonth) monthlyIncome += amount;
        monthlyBalanceMap[monthKey] = (monthlyBalanceMap[monthKey] || 0) + amount;
      } else {
        totalExpenses += amount;
        if (txDate >= startOfMonth) monthlyExpenses += amount;
        if (txDate >= startOfToday) todaysSpending += amount;
        if (amount > highestExpense) highestExpense = amount;
        monthlyExpenseMap[monthKey] = (monthlyExpenseMap[monthKey] || 0) + amount;
        monthlyBalanceMap[monthKey] = (monthlyBalanceMap[monthKey] || 0) - amount;
      }
    }

    const currentBalance = totalIncome - totalExpenses;
    const savings = currentBalance > 0 ? currentBalance : 0;

    const monthKeys = Object.keys(monthlyExpenseMap);
    const averageMonthlySpending =
      monthKeys.length > 0
        ? Object.values(monthlyExpenseMap).reduce((a, b) => a + b, 0) / monthKeys.length
        : 0;

    // Build sorted arrays for charts (last 6 months)
    const sortedMonths = Object.keys({ ...monthlyExpenseMap, ...monthlyBalanceMap }).sort();
    const last6Months = sortedMonths.slice(-6);

    const monthlyExpenseChart = last6Months.map((key) => ({
      month: key,
      expense: Math.round((monthlyExpenseMap[key] || 0) * 100) / 100,
    }));

    let runningBalance = 0;
    const balanceHistory = sortedMonths.map((key) => {
      runningBalance += monthlyBalanceMap[key] || 0;
      return { month: key, balance: Math.round(runningBalance * 100) / 100 };
    });
    const balanceOverTime = balanceHistory.slice(-6);

    res.status(200).json({
      success: true,
      data: {
        currentBalance: round2(currentBalance),
        totalIncome: round2(totalIncome),
        totalExpenses: round2(totalExpenses),
        savings: round2(savings),
        monthlyIncome: round2(monthlyIncome),
        monthlyExpenses: round2(monthlyExpenses),
        todaysSpending: round2(todaysSpending),
        highestExpense: round2(highestExpense),
        averageMonthlySpending: round2(averageMonthlySpending),
        incomeVsExpense: [
          { name: "Income", value: round2(totalIncome) },
          { name: "Expense", value: round2(totalExpenses) },
        ],
        monthlyExpenseChart,
        balanceOverTime,
      },
    });
  } catch (error) {
    next(error);
  }
};

function round2(num) {
  return Math.round((num + Number.EPSILON) * 100) / 100;
}
