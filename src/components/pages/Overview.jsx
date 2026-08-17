import { useMemo, useState } from "react";

import useExpenses from "../hooks/useExpenses";

import BalanceCard from "../BalanceCard";
import BudgetCard from "../BudgetCard";
import ExpenseChart from "../ExpenseChart";
import CategoryBreakdown from "../CategoryBreakdown";
import TransactionTable from "../TransactionTable";
import ExpenseModal from "../ExpenseModal";

import {
  PageWrapper,
  DashboardGrid,
  TopGrid,
  BottomGrid,
} from "../../styles/DashboardStyles";

import {
  HeaderRow,
  AddButton,
} from "../../styles/OverviewStyles";

const Overview = () => {
  const {
    expenses,
    loading,
    error,
    addExpense,
  } = useExpenses();

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const totalIncome = useMemo(() => {
    return expenses
      .filter((item) => item.type === "income")
      .reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );
  }, [expenses]);

  const totalExpenses = useMemo(() => {
    return expenses
      .filter((item) => item.type === "expense")
      .reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );
  }, [expenses]);

  const balance = useMemo(() => {
    return totalIncome - totalExpenses;
  }, [totalIncome, totalExpenses]);

  if (loading) {
    return (
      <PageWrapper>
        Loading dashboard...
      </PageWrapper>
    );
  }

  if (error) {
    return (
      <PageWrapper>
        {error}
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <HeaderRow>
        <div>
          <h2>Financial Overview</h2>

          <p>
            Track your income and expenses.
          </p>
        </div>

        <AddButton
          onClick={() => setIsModalOpen(true)}
        >
          + Add Transaction
        </AddButton>
        
      </HeaderRow>

      <DashboardGrid>
        <TopGrid>
          <BalanceCard
            balance={balance}
            income={totalIncome}
            expenses={totalExpenses}
          />

          <ExpenseChart
            expenses={expenses}
          />

          <CategoryBreakdown
            expenses={expenses}
          />
        </TopGrid>

        <BottomGrid>
          <TransactionTable
            expenses={expenses}
          />

          <BudgetCard
            budget={2800}
            spent={totalExpenses}
          />
        </BottomGrid>
      </DashboardGrid>

      <ExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={addExpense}
      />
    </PageWrapper>
  );
};

export default Overview;