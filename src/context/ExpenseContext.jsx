import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getExpenses,
  saveExpenses,
} from "../services/expenseApi";

const ExpenseContext = createContext(null);

export const ExpenseProvider = ({ children }) => {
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

  const addExpense = useCallback(async (newExpense) => {
    try {
      const expense = {
        ...newExpense,
        id: crypto.randomUUID(),
        amount: Number(newExpense.amount),
      };

      setExpenses((currentExpenses) => {
        const updatedExpenses = [
          expense,
          ...currentExpenses,
        ];

        saveExpenses(updatedExpenses);

        return updatedExpenses;
      });

      return expense;
    } catch (err) {
      console.error(err);
      setError("Failed to add transaction.");
      return null;
    }
  }, []);

  const updateExpense = useCallback(async (id, updatedData) => {
    try {
      let updatedExpenses = [];

      setExpenses((currentExpenses) => {
        updatedExpenses = currentExpenses.map((expense) =>
          expense.id === id
            ? {
                ...expense,
                ...updatedData,
                amount: Number(updatedData.amount),
              }
            : expense
        );

        saveExpenses(updatedExpenses);

        return updatedExpenses;
      });

      return updatedExpenses.find(
        (expense) => expense.id === id
      );
    } catch (err) {
      console.error(err);
      setError("Failed to update transaction.");
      return null;
    }
  }, []);

  const deleteExpense = useCallback(async (id) => {
    try {
      setExpenses((currentExpenses) => {
        const updatedExpenses = currentExpenses.filter(
          (expense) => expense.id !== id
        );

        saveExpenses(updatedExpenses);

        return updatedExpenses;
      });
    } catch (err) {
      console.error(err);
      setError("Failed to delete transaction.");
    }
  }, []);

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        loading,
        error,
        addExpense,
        updateExpense,
        deleteExpense,
        reloadExpenses: loadExpenses,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenseContext = () => {
  const context = useContext(ExpenseContext);

  if (!context) {
    throw new Error(
      "useExpenseContext must be used inside ExpenseProvider"
    );
  }

  return context;
};