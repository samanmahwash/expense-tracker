const { body } = require("express-validator");
const { INCOME_CATEGORIES, EXPENSE_CATEGORIES } = require("../models/Transaction");

// Reusable validation chains, wired into routes via express-validator

exports.registerValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 60 })
    .withMessage("Name must be between 2 and 60 characters"),
  body("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Please provide a valid email address"),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
];

exports.loginValidation = [
  body("email").trim().notEmpty().withMessage("Email is required").isEmail().withMessage("Please provide a valid email address"),
  body("password").notEmpty().withMessage("Password is required"),
];

exports.transactionValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("amount").notEmpty().withMessage("Amount is required").isFloat({ gt: 0 }).withMessage("Amount must be a positive number"),
  body("type").notEmpty().withMessage("Type is required").isIn(["income", "expense"]).withMessage("Type must be 'income' or 'expense'"),
  body("category")
    .notEmpty()
    .withMessage("Category is required")
    .custom((value, { req }) => {
      const list = req.body.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
      if (!list.includes(value)) {
        throw new Error("Invalid category for the selected transaction type");
      }
      return true;
    }),
  body("date").optional().isISO8601().withMessage("Date must be a valid date"),
  body("description").optional().isLength({ max: 500 }).withMessage("Description is too long"),
];
