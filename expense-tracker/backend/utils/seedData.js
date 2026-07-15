/**
 * Seeds the database with a demo user and sample transactions.
 * Run with: npm run seed
 */
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Transaction = require("../models/Transaction");

const run = async () => {
  await connectDB();

  const email = "demo@expensetracker.com";
  await User.deleteOne({ email });
  await Transaction.deleteMany({});

  const user = await User.create({
    name: "Demo User",
    email,
    password: "password123",
  });

  const today = new Date();
  const daysAgo = (n) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - n);

  const sampleTransactions = [
    { title: "Monthly Salary", amount: 3500, type: "income", category: "Salary", date: daysAgo(28), description: "July salary" },
    { title: "Freelance Website Project", amount: 600, type: "income", category: "Freelancing", date: daysAgo(20), description: "Client landing page" },
    { title: "Stock Dividend", amount: 120, type: "income", category: "Investment", date: daysAgo(15) },
    { title: "Grocery Shopping", amount: 145.5, type: "expense", category: "Food", date: daysAgo(2), description: "Weekly groceries" },
    { title: "Netflix Subscription", amount: 15.99, type: "expense", category: "Entertainment", date: daysAgo(5) },
    { title: "Electricity Bill", amount: 80, type: "expense", category: "Bills", date: daysAgo(10) },
    { title: "Apartment Rent", amount: 950, type: "expense", category: "Rent", date: daysAgo(27) },
    { title: "Gas Fill Up", amount: 45.3, type: "expense", category: "Fuel", date: daysAgo(3) },
    { title: "Online Course", amount: 60, type: "expense", category: "Education", date: daysAgo(12) },
    { title: "Doctor Visit", amount: 90, type: "expense", category: "Health", date: daysAgo(8) },
    { title: "Weekend Trip", amount: 320, type: "expense", category: "Travel", date: daysAgo(18) },
    { title: "New Headphones", amount: 75, type: "expense", category: "Shopping", date: daysAgo(1) },
  ];

  await Transaction.insertMany(
    sampleTransactions.map((t) => ({ ...t, userId: user._id }))
  );

  console.log("Seed data created:");
  console.log(`  Demo user email: ${email}`);
  console.log(`  Demo user password: password123`);
  console.log(`  ${sampleTransactions.length} sample transactions inserted`);

  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
