import { useMemo, useState } from "react";
import styled from "styled-components";
import {
  Search,
  Plus,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  WalletCards,
  CalendarDays,
} from "lucide-react";

import useExpenses from "../hooks/useExpenses";
import ExpenseModal from "../ExpenseModal";

/* =========================
   PAGE
========================= */

const Page = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 35px 86px 70px;
  // background-color: #0d0d11;

  @media (max-width: 900px) {
    padding: 25px 20px 50px;
  }
`;

/* =========================
   TOP HEADER
========================= */

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 28px;

  @media (max-width: 700px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const TitleArea = styled.div`
  h1 {
    margin: 0 0 8px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 32px;
    font-weight: 500;
    color: #e9b164;
    letter-spacing: -0.5px;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: #666872;
    line-height: 1.6;
  }
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;

  padding: 12px 18px;

  border: none;
  border-radius: 11px;

  background: #665fe0;
  color: #ffffff;

  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  box-shadow: 0 8px 20px rgba(102, 95, 224, 0.22);

  transition: 0.2s ease;

  &:hover {
    background: #554ed0;
    transform: translateY(-1px);
  }
`;

/* =========================
   SUMMARY CARDS
========================= */

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-bottom: 22px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

const SummaryCard = styled.div`
  position: relative;
  overflow: hidden;

  min-height: 135px;
  padding: 22px;

  border: 1px solid #34343d;
  border-radius: 18px;

  background:
    radial-gradient(
      circle at 100% 0%,
      rgba(102, 95, 224, 0.18),
      transparent 35%
    ),
    #202025;

  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);

  transition: 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: #454550;
  }
`;

const SummaryTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SummaryLabel = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: #b9b9c2;
`;

const IconBox = styled.div`
  width: 38px;
  height: 38px;

  display: grid;
  place-items: center;

  border-radius: 11px;

  background: rgba(255, 255, 255, 0.07);
  color: #d7d3ff;

  border: 1px solid rgba(255, 255, 255, 0.08);
`;

const SummaryValue = styled.div`
  margin-top: 22px;

  font-family: Georgia, "Times New Roman", serif;
  font-size: 26px;
  font-weight: 600;

  color: ${(props) =>
    props.$type === "income"
      ? "#42d392"
      : props.$type === "expense"
      ? "#ff6268"
      : "#ffffff"};
`;

/* =========================
   FILTER CARD
========================= */

const FilterCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 18px;

  padding: 15px;

  margin-bottom: 22px;

  border: 1px solid #34343d;
  border-radius: 17px;

  background: #202025;

  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.07);

  @media (max-width: 700px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SearchBox = styled.div`
  position: relative;
  flex: 1;

  svg {
    position: absolute;
    left: 14px;
    top: 50%;

    transform: translateY(-50%);

    color: #a7a7b1;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  box-sizing: border-box;

  padding: 12px 14px 12px 42px;

  border: 1px solid #3a3a45;
  border-radius: 11px;

  outline: none;

  background: #29292f;
  color: #ffffff;

  font-size: 13px;

  &::placeholder {
    color: #858590;
  }

  &:focus {
    border-color: #665fe0;
    box-shadow: 0 0 0 3px rgba(102, 95, 224, 0.12);
  }
`;

const FilterButtons = styled.div`
  display: flex;
  gap: 7px;
`;

const FilterButton = styled.button`
  padding: 10px 15px;

  border: 1px solid
    ${(props) => (props.$active ? "#665fe0" : "#3a3a45")};

  border-radius: 10px;

  background: ${(props) =>
    props.$active ? "rgba(102, 95, 224, 0.18)" : "#29292f"};

  color: ${(props) =>
    props.$active ? "#dcd9ff" : "#b5b5be"};

  font-size: 13px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    border-color: #665fe0;
    color: #ffffff;
  }
`;

/* =========================
   TRANSACTIONS CARD
========================= */

const TransactionsCard = styled.div`
  overflow: hidden;

  border: 1px solid #34343d;
  border-radius: 18px;

  background: #202025;

  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 20px 23px;

  border-bottom: 1px solid #34343d;
`;

const CardTitle = styled.h2`
  margin: 0;

  font-family: Georgia, "Times New Roman", serif;

  font-size: 19px;
  font-weight: 500;

  color: #ffffff;
`;

const CountBadge = styled.span`
  padding: 6px 10px;

  border-radius: 20px;

  background: rgba(102, 95, 224, 0.15);

  color: #c7c3ff;

  font-size: 11px;
  font-weight: 600;
`;

/* =========================
   TRANSACTION ROW
========================= */

const TransactionRow = styled.div`
  display: grid;

  grid-template-columns:
    minmax(260px, 1.6fr)
    minmax(120px, 0.8fr)
    minmax(140px, 0.9fr)
    auto
    auto;

  align-items: center;

  gap: 20px;

  padding: 17px 23px;

  border-bottom: 1px solid #303038;

  transition: 0.2s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: #28282f;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr auto;

    .details {
      display: none;
    }
  }
`;

const TransactionMain = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
`;

const TypeIcon = styled.div`
  width: 40px;
  height: 40px;

  flex-shrink: 0;

  display: grid;
  place-items: center;

  border-radius: 12px;

  background: ${(props) =>
    props.$type === "income"
      ? "rgba(66, 211, 146, 0.12)"
      : "rgba(255, 98, 104, 0.12)"};

  color: ${(props) =>
    props.$type === "income" ? "#42d392" : "#ff6268"};
`;

const TransactionInfo = styled.div`
  min-width: 0;
`;

const TransactionTitle = styled.div`
  overflow: hidden;

  margin-bottom: 5px;

  color: #ffffff;

  font-size: 14px;
  font-weight: 600;

  white-space: nowrap;
  text-overflow: ellipsis;
`;

const DateText = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;

  color: #9999a5;

  font-size: 12px;
`;

const Detail = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  span:first-child {
    color: #858591;
    font-size: 11px;
  }

  span:last-child {
    color: #d7d7df;
    font-size: 13px;
    font-weight: 500;
  }
`;

const Amount = styled.div`
  min-width: 115px;

  text-align: right;

  color: ${(props) =>
    props.$type === "income" ? "#42d392" : "#ff6268"};

  font-family: Georgia, "Times New Roman", serif;

  font-size: 15px;
  font-weight: 600;
`;

const DeleteButton = styled.button`
  width: 34px;
  height: 34px;

  display: grid;
  place-items: center;

  border: 1px solid #3a3a44;
  border-radius: 9px;

  background: #29292f;

  color: #a6a6b0;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    color: #ff6268;
    border-color: rgba(255, 98, 104, 0.4);
    background: rgba(255, 98, 104, 0.08);
  }
`;

/* =========================
   EMPTY STATE
========================= */

const EmptyState = styled.div`
  padding: 60px 20px;

  text-align: center;

  color: #9c9ca7;

  h3 {
    margin: 12px 0 6px;

    color: #ffffff;

    font-size: 16px;
  }

  p {
    margin: 0;

    color: #898994;

    font-size: 13px;
  }
`;

/* =========================
   COMPONENT
========================= */

function Transactions() {
  const {
    expenses,
    loading,
    error,
    addExpense,
    deleteExpense,
  } = useExpenses();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);

  /* =========================
     SUMMARY
  ========================= */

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

  /* =========================
     FILTER
  ========================= */

  const filteredExpenses = useMemo(() => {
    const query = search.toLowerCase().trim();

    return expenses.filter((item) => {
      const matchesFilter =
        filter === "all" || item.type === filter;

      const matchesSearch =
        !query ||
        item.title?.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query) ||
        item.paymentMethod?.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [expenses, search, filter]);

  /* =========================
     FORMAT MONEY
  ========================= */

  const formatAmount = (amount) => {
    return Number(amount).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  /* =========================
     FORMAT DATE
  ========================= */

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString(
      "en-US",
      {
        month: "short",
        day: "numeric",
        year: "numeric",
      }
    );
  };

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <Page>
        <EmptyState>
          Loading transactions...
        </EmptyState>
      </Page>
    );
  }

  /* =========================
     ERROR
  ========================= */

  if (error) {
    return (
      <Page>
        <EmptyState>
          <h3>Something went wrong</h3>
          <p>{error}</p>
        </EmptyState>
      </Page>
    );
  }

  /* =========================
     UI
  ========================= */

  return (
    <Page>
      <PageHeader>
        <TitleArea>
          <h1>Transactions</h1>

          <p>
            Manage and review all your income and
            expenses in one place.
          </p>
        </TitleArea>

        <AddButton
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={17} />
          Add Transaction
        </AddButton>
      </PageHeader>

      {/* SUMMARY CARDS */}

      <SummaryGrid>
        <SummaryCard>
          <SummaryTop>
            <SummaryLabel>
              Total Income
            </SummaryLabel>

            <IconBox>
              <ArrowUpRight size={18} />
            </IconBox>
          </SummaryTop>

          <SummaryValue $type="income">
            +${formatAmount(totalIncome)}
          </SummaryValue>
        </SummaryCard>

        <SummaryCard>
          <SummaryTop>
            <SummaryLabel>
              Total Expenses
            </SummaryLabel>

            <IconBox>
              <ArrowDownRight size={18} />
            </IconBox>
          </SummaryTop>

          <SummaryValue $type="expense">
            ${formatAmount(totalExpenses)}
          </SummaryValue>
        </SummaryCard>

        <SummaryCard>
          <SummaryTop>
            <SummaryLabel>
              Total Transactions
            </SummaryLabel>

            <IconBox>
              <WalletCards size={18} />
            </IconBox>
          </SummaryTop>

          <SummaryValue>
            {expenses.length}
          </SummaryValue>
        </SummaryCard>
      </SummaryGrid>

      {/* SEARCH + FILTER */}

      <FilterCard>
        <SearchBox>
          <Search size={17} />

          <SearchInput
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search transaction, category or payment..."
          />
        </SearchBox>

        <FilterButtons>
          <FilterButton
            $active={filter === "all"}
            onClick={() => setFilter("all")}
          >
            All
          </FilterButton>

          <FilterButton
            $active={filter === "income"}
            onClick={() => setFilter("income")}
          >
            Income
          </FilterButton>

          <FilterButton
            $active={filter === "expense"}
            onClick={() => setFilter("expense")}
          >
            Expenses
          </FilterButton>
        </FilterButtons>
      </FilterCard>

      {/* TRANSACTIONS */}

      <TransactionsCard>
        <CardHeader>
          <CardTitle>
            Recent Transactions
          </CardTitle>

          <CountBadge>
            {filteredExpenses.length} items
          </CountBadge>
        </CardHeader>

        {filteredExpenses.length === 0 ? (
          <EmptyState>
            <WalletCards
              size={32}
              strokeWidth={1.5}
            />

            <h3>
              No transactions found
            </h3>

            <p>
              Try another search or add a new
              transaction.
            </p>
          </EmptyState>
        ) : (
          filteredExpenses.map((expense) => (
            <TransactionRow
              key={expense.id}
            >
              <TransactionMain>
                <TypeIcon
                  $type={expense.type}
                >
                  {expense.type === "income" ? (
                    <ArrowUpRight size={18} />
                  ) : (
                    <ArrowDownRight size={18} />
                  )}
                </TypeIcon>

                <TransactionInfo>
                  <TransactionTitle>
                    {expense.title}
                  </TransactionTitle>

                  <DateText>
                    <CalendarDays size={12} />
                    {formatDate(expense.date)}
                  </DateText>
                </TransactionInfo>
              </TransactionMain>

              <Detail className="details">
                <span>Category</span>

                <span>
                  {expense.category}
                </span>
              </Detail>

              <Detail className="details">
                <span>
                  Payment Method
                </span>

                <span>
                  {expense.paymentMethod}
                </span>
              </Detail>

              <Amount $type={expense.type}>
                {expense.type === "income"
                  ? "+"
                  : "-"}
                ${formatAmount(expense.amount)}
              </Amount>

              <DeleteButton
                onClick={() =>
                  deleteExpense(expense.id)
                }
                title="Delete transaction"
              >
                <Trash2 size={15} />
              </DeleteButton>
            </TransactionRow>
          ))
        )}
      </TransactionsCard>

      {/* MODAL */}

      <ExpenseModal
        isOpen={isModalOpen}
        onClose={() =>
          setIsModalOpen(false)
        }
        onSubmit={addExpense}
      />
    </Page>
  );
}

export default Transactions;