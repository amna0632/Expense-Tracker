import mockExpenses from "../data/mockExpenses.json";

const STORAGE_KEY = "expenseflow_transactions";

export const getExpenses = async () => {
  const savedExpenses = localStorage.getItem(STORAGE_KEY);

  if (savedExpenses) {
    return JSON.parse(savedExpenses);
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(mockExpenses)
  );

  return mockExpenses;
};

export const saveExpenses = async (expenses) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(expenses)
  );

  return expenses;
};