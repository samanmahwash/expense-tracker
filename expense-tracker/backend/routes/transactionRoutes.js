const express = require("express");
const router = express.Router();
const {
  getTransactions,
  getTransaction,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} = require("../controllers/transactionController");
const { transactionValidation } = require("../utils/validators");
const protect = require("../middleware/auth");

router.use(protect);

router.route("/").get(getTransactions).post(transactionValidation, createTransaction);

router
  .route("/:id")
  .get(getTransaction)
  .put(transactionValidation, updateTransaction)
  .delete(deleteTransaction);

module.exports = router;
