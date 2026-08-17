import React, { useMemo } from "react";
import styled from "styled-components";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PieChart,
  BarChart3,
  CreditCard,
  ShoppingBag,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from "lucide-react";

import useExpenses from "../hooks/useExpenses";

export const Analytics = () => {
  const { expenses = [], loading, error } = useExpenses();

  // =====================================================
  // CALCULATIONS
  // =====================================================

  const totalIncome = useMemo(() => {
    return expenses
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + Number(item.amount), 0);
  }, [expenses]);

  const totalExpenses = useMemo(() => {
    return expenses
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + Number(item.amount), 0);
  }, [expenses]);

  const balance = totalIncome - totalExpenses;

  const expenseRate =
    totalIncome > 0
      ? Math.round((totalExpenses / totalIncome) * 100)
      : 0;

  // =====================================================
  // CATEGORY ANALYTICS
  // =====================================================

  const categoryData = useMemo(() => {
    const categories = {};

    expenses
      .filter((item) => item.type === "expense")
      .forEach((item) => {
        const category = item.category || "Other";

        categories[category] =
          (categories[category] || 0) + Number(item.amount);
      });

    return Object.entries(categories)
      .map(([name, amount]) => ({
        name,
        amount,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses]);

  const maxCategoryAmount =
    categoryData.length > 0
      ? Math.max(...categoryData.map((item) => item.amount))
      : 1;

  // =====================================================
  // PAYMENT METHOD ANALYTICS
  // =====================================================

  const paymentData = useMemo(() => {
    const methods = {};

    expenses
      .filter((item) => item.type === "expense")
      .forEach((item) => {
        const method = item.paymentMethod || "Other";

        methods[method] =
          (methods[method] || 0) + Number(item.amount);
      });

    return Object.entries(methods)
      .map(([name, amount]) => ({
        name,
        amount,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses]);

  const maxPaymentAmount =
    paymentData.length > 0
      ? Math.max(...paymentData.map((item) => item.amount))
      : 1;

  // =====================================================
  // TOP CATEGORY & AVERAGE
  // =====================================================

  const topCategory =
    categoryData.length > 0 ? categoryData[0] : null;

  const expenseTransactions = expenses.filter(
    (item) => item.type === "expense"
  );

  const averageExpense =
    expenseTransactions.length > 0
      ? totalExpenses / expenseTransactions.length
      : 0;

  if (loading) {
    return (
      <Loading>
        <Activity size={22} />
        Loading analytics...
      </Loading>
    );
  }

  if (error) {
    return (
      <ErrorBox>
        Something went wrong: {error}
      </ErrorBox>
    );
  }

  return (
    <Page>
      {/* HEADER */}
      <Header>
        <HeaderLeft>
          <HeaderIcon>
            <BarChart3 size={22} />
          </HeaderIcon>

          <div>
            <Eyebrow>FINANCIAL ANALYTICS</Eyebrow>
            <Title>
              Your Money <span>Insights</span>
            </Title>
            <Subtitle>
              Understand your spending habits and financial performance at a glance.
            </Subtitle>
          </div>
        </HeaderLeft>

        <HeaderBadge>
          <Activity size={15} />
          Live Data
        </HeaderBadge>
      </Header>

      {/* STAT CARDS */}
      <StatsGrid>
        <StatCard>
          <CardHeader>
            <CardLabel>Total Income</CardLabel>
            <StatIcon $type="income">
              <ArrowUpRight size={18} />
            </StatIcon>
          </CardHeader>

          <StatValue $type="income">
            +${totalIncome.toLocaleString()}
          </StatValue>

          <StatBottom>
            <TrendingUp size={14} />
            Money coming in
          </StatBottom>
        </StatCard>

        <StatCard>
          <CardHeader>
            <CardLabel>Total Expenses</CardLabel>
            <StatIcon $type="expense">
              <ArrowDownRight size={18} />
            </StatIcon>
          </CardHeader>

          <StatValue $type="expense">
            -${totalExpenses.toLocaleString()}
          </StatValue>

          <StatBottom>
            <TrendingDown size={14} />
            Money going out
          </StatBottom>
        </StatCard>

        <StatCard>
          <CardHeader>
            <CardLabel>Net Balance</CardLabel>
            <StatIcon $type="balance">
              <Wallet size={18} />
            </StatIcon>
          </CardHeader>

          <StatValue $type={balance >= 0 ? "income" : "expense"}>
            {balance >= 0 ? "+" : "-"}${Math.abs(balance).toLocaleString()}
          </StatValue>

          <StatBottom>
            <Wallet size={14} />
            Available after expenses
          </StatBottom>
        </StatCard>

        <StatCard>
          <CardHeader>
            <CardLabel>Expense Rate</CardLabel>
            <StatIcon $type="analytics">
              <PieChart size={18} />
            </StatIcon>
          </CardHeader>

          <StatValue>{expenseRate}%</StatValue>

          <StatBottom>
            <Activity size={14} />
            Of your total income
          </StatBottom>
        </StatCard>
      </StatsGrid>

      {/* MAIN GRID */}
      <MainGrid>
        <Panel>
          <PanelHeader>
            <div>
              <PanelTitle>Income vs Expenses</PanelTitle>
              <PanelSubtitle>
                Compare your money inflow and outflow
              </PanelSubtitle>
            </div>
            <PanelIcon>
              <BarChart3 size={18} />
            </PanelIcon>
          </PanelHeader>

          <ComparisonChart>
            <ChartRow>
              <ChartInfo>
                <ChartName>
                  <Dot $type="income" />
                  Income
                </ChartName>
                <ChartAmount>${totalIncome.toLocaleString()}</ChartAmount>
              </ChartInfo>

              <ChartTrack>
                <IncomeBar
                  style={{
                    width: totalIncome > 0 ? "100%" : "0%",
                  }}
                />
              </ChartTrack>
            </ChartRow>

            <ChartRow>
              <ChartInfo>
                <ChartName>
                  <Dot $type="expense" />
                  Expenses
                </ChartName>
                <ChartAmount>${totalExpenses.toLocaleString()}</ChartAmount>
              </ChartInfo>

              <ChartTrack>
                <ExpenseBar
                  style={{
                    width:
                      totalIncome > 0
                        ? `${Math.min((totalExpenses / totalIncome) * 100, 100)}%`
                        : totalExpenses > 0
                        ? "100%"
                        : "0%",
                  }}
                />
              </ChartTrack>
            </ChartRow>
          </ComparisonChart>

          <InsightBox $positive={balance >= 0}>
            {balance >= 0 ? (
              <>
                <TrendingUp size={18} />
                <div>
                  <InsightTitle>You're in a positive position</InsightTitle>
                  <InsightText>
                    You currently have ${balance.toLocaleString()} remaining after expenses.
                  </InsightText>
                </div>
              </>
            ) : (
              <>
                <TrendingDown size={18} />
                <div>
                  <InsightTitle>Expenses are higher than income</InsightTitle>
                  <InsightText>
                    Your expenses exceed your income by ${Math.abs(balance).toLocaleString()}.
                  </InsightText>
                </div>
              </>
            )}
          </InsightBox>
        </Panel>

        <Panel>
          <PanelHeader>
            <div>
              <PanelTitle>Spending Summary</PanelTitle>
              <PanelSubtitle>Your overall expense behaviour</PanelSubtitle>
            </div>
            <PanelIcon>
              <Activity size={18} />
            </PanelIcon>
          </PanelHeader>

          <SummaryList>
            <SummaryItem>
              <SummaryIcon>
                <ShoppingBag size={17} />
              </SummaryIcon>
              <SummaryInfo>
                <SummaryLabel>Top Category</SummaryLabel>
                <SummaryValue>
                  {topCategory ? topCategory.name : "No data"}
                </SummaryValue>
              </SummaryInfo>
              <SummaryNumber>
                {topCategory ? `$${topCategory.amount.toLocaleString()}` : "$0"}
              </SummaryNumber>
            </SummaryItem>

            <SummaryItem>
              <SummaryIcon>
                <CreditCard size={17} />
              </SummaryIcon>
              <SummaryInfo>
                <SummaryLabel>Transactions</SummaryLabel>
                <SummaryValue>{expenseTransactions.length}</SummaryValue>
              </SummaryInfo>
              <SummaryNumber>Expenses</SummaryNumber>
            </SummaryItem>

            <SummaryItem>
              <SummaryIcon>
                <Wallet size={17} />
              </SummaryIcon>
              <SummaryInfo>
                <SummaryLabel>Average Expense</SummaryLabel>
                <SummaryValue>
                  ${averageExpense.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </SummaryValue>
              </SummaryInfo>
              <SummaryNumber>Per transaction</SummaryNumber>
            </SummaryItem>
          </SummaryList>
        </Panel>
      </MainGrid>

      {/* BOTTOM GRID */}
      <BottomGrid>
        <Panel>
          <PanelHeader>
            <div>
              <PanelTitle>Spending by Category</PanelTitle>
              <PanelSubtitle>Where most of your money goes</PanelSubtitle>
            </div>
            <PanelIcon>
              <PieChart size={18} />
            </PanelIcon>
          </PanelHeader>

          {categoryData.length === 0 ? (
            <Empty>No expense data available yet.</Empty>
          ) : (
            <CategoryList>
              {categoryData.map((item) => {
                const percentage =
                  totalExpenses > 0
                    ? Math.round((item.amount / totalExpenses) * 100)
                    : 0;

                return (
                  <CategoryItem key={item.name}>
                    <CategoryTop>
                      <CategoryName>{item.name}</CategoryName>
                      <CategoryAmount>${item.amount.toLocaleString()}</CategoryAmount>
                    </CategoryTop>

                    <CategoryTrack>
                      <CategoryBar
                        style={{
                          width: `${(item.amount / maxCategoryAmount) * 100}%`,
                        }}
                      />
                    </CategoryTrack>

                    <CategoryFooter>
                      <span>{percentage}% of expenses</span>
                      <span>${item.amount.toLocaleString()}</span>
                    </CategoryFooter>
                  </CategoryItem>
                );
              })}
            </CategoryList>
          )}
        </Panel>

        <Panel>
          <PanelHeader>
            <div>
              <PanelTitle>Payment Methods</PanelTitle>
              <PanelSubtitle>How you pay for your expenses</PanelSubtitle>
            </div>
            <PanelIcon>
              <CreditCard size={18} />
            </PanelIcon>
          </PanelHeader>

          {paymentData.length === 0 ? (
            <Empty>No payment data available yet.</Empty>
          ) : (
            <PaymentList>
              {paymentData.map((item) => {
                const percentage =
                  totalExpenses > 0
                    ? Math.round((item.amount / totalExpenses) * 100)
                    : 0;

                return (
                  <PaymentItem key={item.name}>
                    <PaymentTop>
                      <PaymentName>
                        <PaymentDot />
                        {item.name}
                      </PaymentName>
                      <PaymentAmount>${item.amount.toLocaleString()}</PaymentAmount>
                    </PaymentTop>

                    <PaymentTrack>
                      <PaymentBar
                        style={{
                          width: `${(item.amount / maxPaymentAmount) * 100}%`,
                        }}
                      />
                    </PaymentTrack>

                    <PaymentPercentage>
                      {percentage}% of total expenses
                    </PaymentPercentage>
                  </PaymentItem>
                );
              })}
            </PaymentList>
          )}
        </Panel>
      </BottomGrid>
    </Page>
  );
};

export default Analytics;

// =====================================================
// STYLED COMPONENTS
// =====================================================

const Page = styled.div`
  padding: 30px 86px 70px;
  max-width: 1400px;
  margin: 0 auto;
  //  background-color: #0d0d11;
`;

const Loading = styled.div`
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #aaaab5;
  font-size: 14px;
  border-radius : 10px ;
`;

const ErrorBox = styled.div`
  margin: 30px;
  padding: 20px;
  border-radius: 16px;
  background: #321b21;
  border: 1px solid #632c36;
  color: #ff8585;
  font-size: 14px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 28px 30px;
  margin-bottom: 20px;
  border-radius: 22px;
  background: radial-gradient(circle at 10% 20%, rgba(255, 107, 0, 0.15), transparent 35%),
    linear-gradient(135deg, #121215, #1d1e24);
  border: 1px solid #23232a;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);

  @media (max-width: 700px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const HeaderIcon = styled.div`
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 14px;
  background: rgba(255, 107, 0, 0.15);
  border: 1px solid rgba(255, 107, 0, 0.25);
  color: #ff6b00;
`;

const Eyebrow = styled.div`
  margin-bottom: 5px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.7px;
  color: #ff6b00;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 28px;
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.8px;
  color: #ffffff;

  span {
    color: #ff8800;
  }

  @media (max-width: 550px) {
    font-size: 24px;
  }
`;

const Subtitle = styled.p`
  margin: 7px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: #71717a;
`;

const HeaderBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 13px;
  border-radius: 99px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  color: #10b981;
  font-size: 11px;
  font-weight: 600;
  white-space: nowrap;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 20px;

  @media (max-width: 1050px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  position: relative;
  overflow: hidden;
  padding: 21px;
  min-height: 145px;
  border-radius: 18px;
  background: #121215;
  border: 1px solid #23232a;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  transition: 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: #33333f;
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CardLabel = styled.div`
  font-size: 12px;
  color: #a0a0ab;
  font-weight: 500;
`;

const StatIcon = styled.div`
  width: 35px;
  height: 35px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: ${({ $type }) =>
    $type === "income"
      ? "rgba(16, 185, 129, 0.12)"
      : $type === "expense"
      ? "rgba(239, 68, 68, 0.12)"
      : "rgba(255, 107, 0, 0.12)"};
  color: ${({ $type }) =>
    $type === "income"
      ? "#10b981"
      : $type === "expense"
      ? "#ef4444"
      : "#ff6b00"};
`;

const StatValue = styled.div`
  margin-top: 18px;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.7px;
  color: ${({ $type }) =>
    $type === "income"
      ? "#10b981"
      : $type === "expense"
      ? "#ef4444"
      : "#ffffff"};
`;

const StatBottom = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  font-size: 10px;
  color: #71717a;
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 20px;
  margin-bottom: 20px;

  @media (max-width: 950px) {
    grid-template-columns: 1fr;
  }
`;

const BottomGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  padding: 24px;
  border-radius: 20px;
  background: #121215;
  border: 1px solid #23232a;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.3);
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 25px;
`;

const PanelTitle = styled.h3`
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: #ffffff;
`;

const PanelSubtitle = styled.p`
  margin: 6px 0 0;
  font-size: 11px;
  color: #71717a;
`;

const PanelIcon = styled.div`
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 11px;
  background: rgba(255, 107, 0, 0.12);
  color: #ff6b00;
  border: 1px solid rgba(255, 107, 0, 0.2);
`;

const ComparisonChart = styled.div`
  display: flex;
  flex-direction: column;
  gap: 25px;
  padding: 8px 0 20px;
`;

const ChartRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
`;

const ChartInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ChartName = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #a0a0ab;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $type }) => ($type === "income" ? "#10b981" : "#ef4444")};
`;

const ChartAmount = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
`;

const ChartTrack = styled.div`
  width: 100%;
  height: 11px;
  overflow: hidden;
  border-radius: 99px;
  background: #1a1a20;
  border: 1px solid #23232a;
`;

const IncomeBar = styled.div`
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #059669, #10b981);
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.4);
  transition: width 0.7s ease;
`;

const ExpenseBar = styled.div`
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #dc2626, #ef4444);
  box-shadow: 0 0 10px rgba(239, 68, 68, 0.4);
  transition: width 0.7s ease;
`;

const InsightBox = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 15px;
  border-radius: 14px;
  background: ${({ $positive }) =>
    $positive ? "rgba(16, 185, 129, 0.08)" : "rgba(239, 68, 68, 0.08)"};
  border: 1px solid
    ${({ $positive }) =>
      $positive ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)"};
  color: ${({ $positive }) => ($positive ? "#10b981" : "#ef4444")};
`;

const InsightTitle = styled.div`
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
`;

const InsightText = styled.div`
  margin-top: 4px;
  font-size: 11px;
  line-height: 1.5;
  color: #a0a0ab;
`;

const SummaryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const SummaryItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px;
  border-radius: 13px;
  background: #1a1a20;
  border: 1px solid #23232a;
`;

const SummaryIcon = styled.div`
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 10px;
  background: rgba(255, 107, 0, 0.12);
  color: #ff6b00;
`;

const SummaryInfo = styled.div`
  min-width: 0;
  flex: 1;
`;

const SummaryLabel = styled.div`
  font-size: 10px;
  color: #71717a;
`;

const SummaryValue = styled.div`
  margin-top: 3px;
  font-size: 12px;
  font-weight: 600;
  color: #ffffff;
`;

const SummaryNumber = styled.div`
  font-size: 11px;
  color: #a0a0ab;
  font-weight: 600;
  text-align: right;
`;

const CategoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const CategoryItem = styled.div``;

const CategoryTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const CategoryName = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: #a0a0ab;
`;

const CategoryAmount = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
`;

const CategoryTrack = styled.div`
  width: 100%;
  height: 8px;
  overflow: hidden;
  border-radius: 99px;
  background: #1a1a20;
  border: 1px solid #23232a;
`;

const CategoryBar = styled.div`
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #ff6b00, #ff8800);
  box-shadow: 0 0 10px rgba(255, 107, 0, 0.4);
  transition: width 0.7s ease;
`;

const CategoryFooter = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 6px;
  font-size: 10px;
  color: #71717a;
`;

const PaymentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const PaymentItem = styled.div``;

const PaymentTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const PaymentName = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #a0a0ab;
`;

const PaymentDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3b82f6;
  box-shadow: 0 0 8px #3b82f6;
`;

const PaymentAmount = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
`;

const PaymentTrack = styled.div`
  width: 100%;
  height: 8px;
  overflow: hidden;
  border-radius: 99px;
  background: #1a1a20;
  border: 1px solid #23232a;
`;

const PaymentBar = styled.div`
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #2563eb, #3b82f6);
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.4);
  transition: width 0.7s ease;
`;

const PaymentPercentage = styled.div`
  margin-top: 6px;
  font-size: 10px;
  color: #71717a;
`;

const Empty = styled.div`
  padding: 30px 0;
  text-align: center;
  color: #71717a;
  font-size: 12px;
`;