export const INCOME_CATEGORIES = ["Salary", "Freelancing", "Investment", "Business", "Bonus", "Other"];

export const EXPENSE_CATEGORIES = [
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

export const getCategoriesForType = (type) => (type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES);
