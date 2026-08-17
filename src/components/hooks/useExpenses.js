import { useCallback, useEffect, useState } from "react";

import {
  getExpenses,
  saveExpenses,
} from "../services/expenseApi";

const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadExpenses = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getExpenses();

      setExpenses(data);
    } catch (err) {
      console.error(err);

      setError("Failed to load transactions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const addExpense = useCallback(
    async (newExpense) => {
      try {
        const expense = {
          ...newExpense,
          id: crypto.randomUUID(),
          amount: Number(newExpense.amount),
        };

        const updatedExpenses = [
          expense,
          ...expenses,
        ];

        setExpenses(updatedExpenses);

        await saveExpenses(updatedExpenses);

        return expense;
      } catch (err) {
        console.error(err);

        setError("Failed to add transaction.");

        return null;
      }
    },
    [expenses]
  );

  const deleteExpense = useCallback(
    async (id) => {
      try {
        const updatedExpenses = expenses.filter(
          (expense) => expense.id !== id
        );

        setExpenses(updatedExpenses);

        await saveExpenses(updatedExpenses);
      } catch (err) {
        console.error(err);

        setError("Failed to delete transaction.");
      }
    },
    [expenses]
  );

  return {
    expenses,
    loading,
    error,
    addExpense,
    deleteExpense,
    reloadExpenses: loadExpenses,
  };
};

export default useExpenses;