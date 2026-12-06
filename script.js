"use strict";

const currency = "KSh";

function getAmountFromPrompt(label) {
  while (true) {
    const response = window.prompt(`Enter your ${label} in ${currency}:`);

    if (response === null) {
      return null;
    }

    const amount = Number(response.replaceAll(",", "").trim());

    if (Number.isFinite(amount) && amount >= 0) {
      return amount;
    }

    window.alert("Please enter a valid amount of zero or more.");
  }
}

function calculateBalance(budget, expenses) {
  return budget - expenses;
}

function formatCurrency(amount) {
  return `${currency} ${amount.toLocaleString("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function displayBudgetResults(budget, expenses) {
  const remainingBalance = calculateBalance(budget, expenses);

  console.log("SpendWise Budget Summary");
  console.log(`Monthly budget: ${formatCurrency(budget)}`);
  console.log(`Total expenses: ${formatCurrency(expenses)}`);
  console.log(`Remaining balance: ${formatCurrency(remainingBalance)}`);

  if (remainingBalance < 0) {
    console.log("Notice: expenses are greater than the budget.");
  }
}

const monthlyBudget = getAmountFromPrompt("monthly budget");

if (monthlyBudget === null) {
  console.log("Budget check canceled before a budget was entered.");
} else {
  const totalExpenses = getAmountFromPrompt("total expenses");

  if (totalExpenses === null) {
    console.log("Budget check canceled before expenses were entered.");
  } else {
    displayBudgetResults(monthlyBudget, totalExpenses);
  }
}
