import { useMemo } from "react";
import styled from "styled-components";

import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  TrendingUp,
  Receipt,
  Activity,
  CircleDollarSign,
} from "lucide-react";

import useExpenses from "../hooks/useExpenses";

const Balance = () => {
  const { expenses, loading, error } = useExpenses();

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

  const remaining = totalIncome - totalExpenses;

  const incomeTransactions = expenses.filter(
    (item) => item.type === "income"
  );

  const expenseTransactions = expenses.filter(
    (item) => item.type === "expense"
  );

  const averageTransaction =
    expenses.length > 0
      ? expenses.reduce(
          (sum, item) => sum + Number(item.amount),
          0
        ) / expenses.length
      : 0;

  const expensePercentage =
    totalIncome > 0
      ? Math.min((totalExpenses / totalIncome) * 100, 100)
      : totalExpenses > 0
      ? 100
      : 0;

  const balancePercentage =
    totalIncome > 0
      ? Math.max((remaining / totalIncome) * 100, 0)
      : 0;

  const recentTransactions = [...expenses]
    .sort(
      (a, b) =>
        new Date(b.date) - new Date(a.date)
    )
    .slice(0, 5);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return <Loading>Loading balance...</Loading>;
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return <ErrorMessage>{error}</ErrorMessage>;
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <Page>

      {/* HERO */}
      <Hero>
        <HeroGlow />

        <HeroContent>
          <HeroIcon>
            <Wallet size={22} />
          </HeroIcon>

          <div>
            <Eyebrow>
              FINANCIAL HEALTH
            </Eyebrow>

            <HeroTitle>
              Your Money <span>Overview</span>
            </HeroTitle>

            <HeroText>
              A clear picture of where your money is going.
            </HeroText>
          </div>
        </HeroContent>

        <HeroBalance>
          <SmallLabel>
            AVAILABLE BALANCE
          </SmallLabel>

          <HeroAmount $negative={remaining < 0}>
            {remaining < 0 ? "-" : "+"}$
            {Math.abs(remaining).toLocaleString()}
          </HeroAmount>

          <BalanceStatus $negative={remaining < 0}>
            <Activity size={13} />

            {remaining < 0
              ? "You're spending more than your income"
              : "You're within your available income"}
          </BalanceStatus>
        </HeroBalance>
      </Hero>

      {/* STAT CARDS */}
      <StatsGrid>

        {/* INCOME */}
        <StatCard $type="income">
          <CardTop>
            <CardLabel>
              Total Income
            </CardLabel>

            <IconBox $type="income">
              <ArrowUpRight size={18} />
            </IconBox>
          </CardTop>

          <StatAmount $type="income">
            +${totalIncome.toLocaleString()}
          </StatAmount>

          <CardFooter $type="income">
            <TrendingUp size={14} />
            {incomeTransactions.length} income transactions
          </CardFooter>
        </StatCard>

        {/* EXPENSE */}
        <StatCard $type="expense">
          <CardTop>
            <CardLabel>
              Total Expenses
            </CardLabel>

            <IconBox $type="expense">
              <ArrowDownRight size={18} />
            </IconBox>
          </CardTop>

          <StatAmount $type="expense">
            -${totalExpenses.toLocaleString()}
          </StatAmount>

          <CardFooter $type="expense">
            <Receipt size={14} />
            {expenseTransactions.length} expense transactions
          </CardFooter>
        </StatCard>

        {/* AVERAGE */}
        <StatCard>
          <CardTop>
            <CardLabel>
              Average Transaction
            </CardLabel>

            <IconBox>
              <CircleDollarSign size={18} />
            </IconBox>
          </CardTop>

          <StatAmount>
            $
            {averageTransaction.toLocaleString(
              undefined,
              {
                maximumFractionDigits: 0,
              }
            )}
          </StatAmount>

          <CardFooter>
            <Activity size={14} />
            Across {expenses.length} transactions
          </CardFooter>
        </StatCard>

      </StatsGrid>

      {/* MAIN GRID */}
      <MainGrid>

        {/* FINANCIAL HEALTH */}
        <Panel>

          <PanelHeader>
            <div>
              <PanelTitle>
                Financial Health
              </PanelTitle>

              <PanelSubtitle>
                Income compared with your spending
              </PanelSubtitle>
            </div>

            <HealthIcon>
              <TrendingUp size={18} />
            </HealthIcon>
          </PanelHeader>

          {/* PROGRESS */}
          <ProgressSection>

            {/* EXPENSE VS INCOME */}
            <ProgressHeader>
              <ProgressLabel>
                Expenses vs Income
              </ProgressLabel>

              <ProgressValue>
                {Math.round(expensePercentage)}%
              </ProgressValue>
            </ProgressHeader>

            <ProgressTrack>
              <ExpenseProgress
                style={{
                  width: `${expensePercentage}%`,
                }}
              />
            </ProgressTrack>

            {/* BALANCE */}
            <ProgressHeader>
              <ProgressLabel>
                Available Balance
              </ProgressLabel>

              <ProgressValue>
                {Math.round(balancePercentage)}%
              </ProgressValue>
            </ProgressHeader>

            <ProgressTrack>
              <BalanceProgress
                style={{
                  width: `${balancePercentage}%`,
                }}
              />
            </ProgressTrack>

          </ProgressSection>

          {/* METRICS */}
          <Metrics>

            <Metric>
              <MetricIcon>
                <Receipt size={16} />
              </MetricIcon>

              <div>
                <MetricLabel>
                  Total Transactions
                </MetricLabel>

                <MetricValue>
                  {expenses.length}
                </MetricValue>
              </div>
            </Metric>

            <Metric>
              <MetricIcon $green>
                <ArrowUpRight size={16} />
              </MetricIcon>

              <div>
                <MetricLabel>
                  Income Transactions
                </MetricLabel>

                <MetricValue>
                  {incomeTransactions.length}
                </MetricValue>
              </div>
            </Metric>

            <Metric>
              <MetricIcon $red>
                <ArrowDownRight size={16} />
              </MetricIcon>

              <div>
                <MetricLabel>
                  Expense Transactions
                </MetricLabel>

                <MetricValue>
                  {expenseTransactions.length}
                </MetricValue>
              </div>
            </Metric>

          </Metrics>
        </Panel>

        {/* RECENT ACTIVITY */}
        <Panel>

          <PanelHeader>
            <div>
              <PanelTitle>
                Recent Activity
              </PanelTitle>

              <PanelSubtitle>
                Your latest financial movements
              </PanelSubtitle>
            </div>

            <ActivityIcon>
              <Activity size={18} />
            </ActivityIcon>
          </PanelHeader>

          <TransactionList>

            {recentTransactions.length === 0 ? (
              <EmptyState>
                <Receipt size={24} />
                <span>No transactions yet.</span>
              </EmptyState>
            ) : (
              recentTransactions.map((transaction) => {

                const isIncome =
                  transaction.type === "income";

                return (
                  <Transaction
                    key={transaction.id}
                    $income={isIncome}
                  >

                    <TransactionLeft>

                      <TransactionIcon
                        $income={isIncome}
                      >
                        {isIncome ? (
                          <ArrowUpRight size={16} />
                        ) : (
                          <ArrowDownRight size={16} />
                        )}
                      </TransactionIcon>

                      <TransactionInfo>

                        <TransactionTitle>
                          {transaction.title}
                        </TransactionTitle>

                        <TransactionDate>
                          {transaction.date}
                          {" · "}
                          {transaction.category}
                        </TransactionDate>

                      </TransactionInfo>

                    </TransactionLeft>

                    <TransactionAmount
                      $income={isIncome}
                    >
                      {isIncome ? "+" : "-"}$
                      {Number(
                        transaction.amount
                      ).toLocaleString()}
                    </TransactionAmount>

                  </Transaction>
                );
              })
            )}

          </TransactionList>

        </Panel>

      </MainGrid>

    </Page>
  );
};

export default Balance;

/* =========================================================
   STYLES (BLACK & ORANGE THEME)
========================================================= */

const Page = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 30px 86px 70px;
  color: #f3f3f5;
  //  background-color: #0d0d11;
`;

const Loading = styled.div`
  min-height: 400px;
  display: grid;
  place-items: center;
  font-size: 15px;
  font-weight: 500;
  color: #ff9d42;
`;

const ErrorMessage = styled.div`
  margin: 30px;
  padding: 20px;
  border: 1px solid rgba(255, 77, 77, 0.3);
  border-radius: 14px;
  background: #1a0a0a;
  color: #ff5555;
  font-size: 14px;
`;

const Hero = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  min-height: 190px;
  padding: 30px 34px;
  margin-bottom: 22px;
  overflow: hidden;
  border: 1px solid rgba(255, 107, 0, 0.2);
  border-radius: 24px;
  background:
    radial-gradient(
      circle at 15% 20%,
      rgba(255, 107, 0, 0.22),
      transparent 40%
    ),
    radial-gradient(
      circle at 90% 80%,
      rgba(255, 153, 0, 0.08),
      transparent 35%
    ),
    linear-gradient(
      135deg,
      #0d0d0f,
      #16161c
    );
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5);

  @media (max-width: 750px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const HeroGlow = styled.div`
  position: absolute;
  width: 250px;
  height: 250px;
  top: -120px;
  right: 80px;
  border-radius: 50%;
  background: rgba(255, 107, 0, 0.16);
  filter: blur(60px);
  pointer-events: none;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 17px;
`;

const HeroIcon = styled.div`
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 15px;
  background: rgba(255, 107, 0, 0.12);
  border: 1px solid rgba(255, 107, 0, 0.25);
  color: #ff9500;
`;

const Eyebrow = styled.div`
  margin-bottom: 6px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.8px;
  color: #ff9500;
`;

const HeroTitle = styled.h1`
  margin: 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.8px;
  color: #f8f8fa;

  span {
    color: #ff7700;
  }

  @media (max-width: 600px) {
    font-size: 24px;
  }
`;

const HeroText = styled.p`
  margin: 7px 0 0;
  font-size: 12px;
  color: #a0a0ab;
`;

const HeroBalance = styled.div`
  position: relative;
  z-index: 1;
  min-width: 230px;
  padding: 16px 18px;
  border-radius: 15px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 107, 0, 0.18);

  @media (max-width: 750px) {
    width: 100%;
  }
`;

const SmallLabel = styled.div`
  font-size: 9px;
  letter-spacing: 1.5px;
  color: #8f8f9e;
`;

const HeroAmount = styled.div`
  margin-top: 5px;
  font-size: 30px;
  font-weight: 650;
  letter-spacing: -1px;
  color: ${({ $negative }) =>
    $negative ? "#ff5252" : "#ff9d42"};
`;

const BalanceStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 7px;
  font-size: 10px;
  color: ${({ $negative }) =>
    $negative ? "#ff7777" : "#ffb066"};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 20px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  position: relative;
  overflow: hidden;
  padding: 22px;
  border: 1px solid #23232c;
  border-radius: 18px;
  background: linear-gradient(145deg, #16161c, #0f0f13);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.35);
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &::after {
    content: "";
    position: absolute;
    width: 90px;
    height: 90px;
    right: -35px;
    bottom: -35px;
    border-radius: 50%;
    background: ${({ $type }) =>
      $type === "income"
        ? "rgba(255, 153, 0, 0.08)"
        : $type === "expense"
        ? "rgba(255, 77, 77, 0.08)"
        : "rgba(255, 107, 0, 0.08)"};
  }

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(255, 107, 0, 0.4);
    box-shadow: 0 18px 45px rgba(255, 107, 0, 0.12);
  }
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CardLabel = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #a3a3b0;
`;

const IconBox = styled.div`
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: ${({ $type }) =>
    $type === "income"
      ? "rgba(255, 153, 0, 0.14)"
      : $type === "expense"
      ? "rgba(255, 77, 77, 0.14)"
      : "rgba(255, 107, 0, 0.14)"};
  color: ${({ $type }) =>
    $type === "income"
      ? "#ffab36"
      : $type === "expense"
      ? "#ff5555"
      : "#ff7700"};
  border: 1px solid
    ${({ $type }) =>
      $type === "income"
        ? "rgba(255, 170, 0, 0.2)"
        : $type === "expense"
        ? "rgba(255, 77, 77, 0.2)"
        : "rgba(255, 107, 0, 0.2)"};
`;

const StatAmount = styled.div`
  margin-top: 16px;
  font-size: 26px;
  font-weight: 650;
  letter-spacing: -0.7px;
  color: ${({ $type }) =>
    $type === "income"
      ? "#ffb042"
      : $type === "expense"
      ? "#ff5252"
      : "#f2f2f5"};
`;

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 11px;
  font-size: 10px;
  color: ${({ $type }) =>
    $type === "income"
      ? "#e69d37"
      : $type === "expense"
      ? "#c75c5c"
      : "#8f8f9e"};
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  padding: 24px;
  border: 1px solid #23232c;
  border-radius: 20px;
  background: linear-gradient(145deg, #16161c, #0f0f13);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.35);
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 25px;
`;

const PanelTitle = styled.h3`
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  color: #f0f0f3;
`;

const PanelSubtitle = styled.p`
  margin: 6px 0 0;
  font-size: 11px;
  color: #8f8f9e;
`;

const HealthIcon = styled.div`
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: rgba(255, 107, 0, 0.12);
  border: 1px solid rgba(255, 107, 0, 0.2);
  color: #ff7700;
`;

const ActivityIcon = styled.div`
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: rgba(255, 153, 0, 0.12);
  border: 1px solid rgba(255, 153, 0, 0.2);
  color: #ff9a00;
`;

const ProgressSection = styled.div`
  margin-bottom: 24px;
`;

const ProgressHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 9px;
`;

const ProgressLabel = styled.span`
  font-size: 11px;
  font-weight: 500;
  color: #a3a3b0;
`;

const ProgressValue = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: #e3e3e8;
`;

const ProgressTrack = styled.div`
  width: 100%;
  height: 9px;
  overflow: hidden;
  border-radius: 99px;
  background: #1f1f27;
  margin-bottom: 20px;
  border: 1px solid #2a2a35;
`;

const ExpenseProgress = styled.div`
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #ff4500, #ff7700);
  box-shadow: 0 0 12px rgba(255, 85, 0, 0.4);
  transition: width 0.5s ease;
`;

const BalanceProgress = styled.div`
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #ff8800, #ffba00);
  box-shadow: 0 0 12px rgba(255, 136, 0, 0.35);
  transition: width 0.5s ease;
`;

const Metrics = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid #23232c;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
  }
`;

const Metric = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 13px;
  background: #181820;
  border: 1px solid #262632;
  transition: 0.2s ease;

  &:hover {
    background: #1f1f29;
    border-color: rgba(255, 107, 0, 0.3);
  }
`;

const MetricIcon = styled.div`
  width: 31px;
  height: 31px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 9px;
  background: ${({ $green, $red }) =>
    $green
      ? "rgba(255, 170, 0, 0.14)"
      : $red
      ? "rgba(255, 77, 77, 0.14)"
      : "rgba(255, 107, 0, 0.14)"};
  color: ${({ $green, $red }) =>
    $green
      ? "#ffb042"
      : $red
      ? "#ff5555"
      : "#ff7700"};
`;

const MetricLabel = styled.div`
  font-size: 9px;
  color: #8a8a98;
`;

const MetricValue = styled.div`
  margin-top: 3px;
  font-size: 15px;
  font-weight: 650;
  color: #eeeeF2;
`;

const TransactionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
`;

const EmptyState = styled.div`
  min-height: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 14px;
  background: #181820;
  border: 1px solid #262632;
  color: #777785;
  font-size: 12px;
`;

const Transaction = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  border-radius: 13px;
  background: #181820;
  border: 1px solid #242430;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    background: #20202a;
    border-color: rgba(255, 107, 0, 0.3);
    transform: translateX(2px);
  }
`;

const TransactionLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
`;

const TransactionIcon = styled.div`
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: ${({ $income }) =>
    $income
      ? "rgba(255, 170, 0, 0.14)"
      : "rgba(255, 77, 77, 0.14)"};
  color: ${({ $income }) =>
    $income ? "#ffab36" : "#ff5555"};
  border: 1px solid
    ${({ $income }) =>
      $income
        ? "rgba(255, 170, 0, 0.2)"
        : "rgba(255, 77, 77, 0.2)"};
`;

const TransactionInfo = styled.div`
  min-width: 0;
`;

const TransactionTitle = styled.div`
  max-width: 190px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 600;
  color: #eeeeF2;
`;

const TransactionDate = styled.div`
  margin-top: 4px;
  font-size: 10px;
  color: #8a8a98;
`;

const TransactionAmount = styled.div`
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 650;
  color: ${({ $income }) =>
    $income ? "#ffab36" : "#ff5555"};
`;