import React from "react";
import styled from "styled-components";
import { Search, SlidersHorizontal } from "lucide-react";

const Card = styled.div`
  background: #121215;
  border: 1px solid #23232a;
  border-radius: 20px;
  padding: 24px;
  min-width: 0;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    border-color: #33333f;
    transform: translateY(-2px);
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const TitleGroup = styled.div``;

const Title = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
`;

const Subtitle = styled.p`
  margin: 4px 0 0;
  color: #71717a;
  font-size: 12px;
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const IconButton = styled.button`
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 1px solid #23232a;
  border-radius: 10px;
  background: #1a1a20;
  color: #a0a0ab;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #ff6b00;
    color: #ff6b00;
    background: #252530;
  }
`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 180px;
  padding: 8px 12px;
  border: 1px solid #23232a;
  border-radius: 10px;
  background: #1a1a20;
  color: #71717a;
  transition: all 0.2s ease;

  &:focus-within {
    border-color: #ff6b00;
    box-shadow: 0 0 10px rgba(255, 107, 0, 0.2);
    color: #ff6b00;
  }

  input {
    width: 100%;
    border: none;
    outline: none;
    background: transparent;
    color: #ffffff;
    font-size: 12px;

    &::placeholder {
      color: #71717a;
    }
  }
`;

const TableWrapper = styled.div`
  overflow-x: auto;
  border-radius: 12px;

  /* Custom Scrollbar */
  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-track {
    background: #121215;
  }
  &::-webkit-scrollbar-thumb {
    background: #23232a;
    border-radius: 4px;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  min-width: 650px;

  th {
    padding: 12px 14px;
    color: #ff6b00;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    text-align: left;
    background: #1a1a20;
    border-bottom: 1px solid #23232a;

    &:first-child {
      border-top-left-radius: 10px;
      border-bottom-left-radius: 10px;
    }
    &:last-child {
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }
  }

  tbody tr {
    transition: background 0.2s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.02);
    }
  }

  td {
    padding: 14px;
    border-bottom: 1px solid #1f1f26;
    font-size: 13px;
    color: #a0a0ab;
  }
`;

const TransactionName = styled.div`
  font-weight: 600;
  color: #ffffff;
`;

const Category = styled.span`
  padding: 5px 10px;
  border-radius: 8px;
  background: rgba(255, 107, 0, 0.1);
  border: 1px solid rgba(255, 107, 0, 0.2);
  color: #ff8800;
  font-size: 11px;
  font-weight: 500;
`;

const Payment = styled.span`
  padding: 5px 10px;
  border-radius: 8px;
  background: #1a1a20;
  border: 1px solid #23232a;
  color: #a0a0ab;
  font-size: 11px;
  font-weight: 500;
`;

const Amount = styled.span`
  color: ${({ $income }) => ($income ? "#10b981" : "#ef4444")};
  font-weight: 700;
  font-size: 14px;
  text-shadow: 0 0 10px
    ${({ $income }) =>
      $income ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)"};
`;

export const TransactionTable = ({ expenses = [] }) => {
  const recentTransactions = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  return (
    <Card>
      <Header>
        <TitleGroup>
          <Title>Recent Transactions</Title>
          <Subtitle>Tracking your recent transactions</Subtitle>
        </TitleGroup>

        <Actions>
          <IconButton>
            <SlidersHorizontal size={16} />
          </IconButton>

          <SearchBox>
            <Search size={14} />
            <input placeholder="Search..." />
          </SearchBox>
        </Actions>
      </Header>

      <TableWrapper>
        <Table>
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Category</th>
              <th>Payment Method</th>
              <th>Date</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {recentTransactions.map((item) => (
              <tr key={item.id}>
                <td>
                  <TransactionName>{item.title}</TransactionName>
                </td>

                <td>
                  <Category>{item.category || "General"}</Category>
                </td>

                <td>
                  <Payment>{item.paymentMethod || "Cash"}</Payment>
                </td>

                <td>
                  {new Date(item.date).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "short",
                  })}
                </td>

                <td>
                  <Amount $income={item.type === "income"}>
                    {item.type === "income" ? "+" : "-"}
                    ${Number(item.amount).toLocaleString()}
                  </Amount>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </TableWrapper>
    </Card>
  );
};

export default TransactionTable;