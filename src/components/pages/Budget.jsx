import { useMemo, useState } from "react";
import styled from "styled-components";

import {
  Wallet,
  Target,
  TrendingDown,
  TrendingUp,
  CircleDollarSign,
  ShoppingBag,
  Utensils,
  Car,
  Film,
  Receipt,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  CheckCircle2,
  Pencil,
} from "lucide-react";

import useExpenses from "../hooks/useExpenses";

/* =====================================================
   BUDGET PAGE
===================================================== */

const Budget = () => {
  const { expenses, loading, error } = useExpenses();

  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    const savedBudget = localStorage.getItem(
      "expenseflow_monthly_budget"
    );

    return savedBudget ? Number(savedBudget) : 2800;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [budgetInput, setBudgetInput] = useState(
    String(monthlyBudget)
  );

  /* =====================================================
     CALCULATIONS
  ===================================================== */

  const totalIncome = useMemo(() => {
    return expenses
      .filter((item) => item.type === "income")
      .reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );
  }, [expenses]);

  const totalSpent = useMemo(() => {
    return expenses
      .filter((item) => item.type === "expense")
      .reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );
  }, [expenses]);

  const remaining = monthlyBudget - totalSpent;

  const spentPercentage =
    monthlyBudget > 0
      ? Math.min(
          (totalSpent / monthlyBudget) * 100,
          100
        )
      : 0;

  const actualPercentage =
    monthlyBudget > 0
      ? (totalSpent / monthlyBudget) * 100
      : 0;

  const expenseTransactions = expenses.filter(
    (item) => item.type === "expense"
  );

  /* =====================================================
     CATEGORY DATA
  ===================================================== */

  const categoryData = useMemo(() => {
    const categories = {};

    expenseTransactions.forEach((expense) => {
      const category = expense.category || "Other";

      if (!categories[category]) {
        categories[category] = 0;
      }

      categories[category] += Number(expense.amount);
    });

    return Object.entries(categories)
      .map(([name, amount]) => ({
        name,
        amount,
        percentage:
          totalSpent > 0
            ? (amount / totalSpent) * 100
            : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenseTransactions, totalSpent]);

  const highestCategory =
    categoryData.length > 0
      ? categoryData[0]
      : null;

  /* =====================================================
     SAVE BUDGET
  ===================================================== */

  const handleSaveBudget = () => {
    const value = Number(budgetInput);

    if (!value || value <= 0) {
      return;
    }

    setMonthlyBudget(value);

    localStorage.setItem(
      "expenseflow_monthly_budget",
      String(value)
    );

    setIsEditing(false);
  };

  /* =====================================================
     CATEGORY ICON
  ===================================================== */

  const getCategoryIcon = (category) => {
    const value = category.toLowerCase();

    if (value.includes("food")) {
      return <Utensils size={17} />;
    }

    if (
      value.includes("transport") ||
      value.includes("travel")
    ) {
      return <Car size={17} />;
    }

    if (value.includes("shopping")) {
      return <ShoppingBag size={17} />;
    }

    if (
      value.includes("entertainment") ||
      value.includes("netflix")
    ) {
      return <Film size={17} />;
    }

    if (
      value.includes("bill") ||
      value.includes("utilit")
    ) {
      return <Receipt size={17} />;
    }

    return <CircleDollarSign size={17} />;
  };

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <Loading>
        <LoadingSpinner />
        Loading budget...
      </Loading>
    );
  }

  /* =====================================================
     ERROR
  ===================================================== */

  if (error) {
    return (
      <ErrorMessage>
        <AlertTriangle size={20} />
        {error}
      </ErrorMessage>
    );
  }

  /* =====================================================
     UI
  ===================================================== */

  return (
    <Page>
      {/* =================================================
          HEADER
      ================================================= */}

      <Header>
        <HeaderLeft>
          <PageIcon>
            <Target size={22} />
          </PageIcon>

          <div>
            <Eyebrow>BUDGET MANAGEMENT</Eyebrow>

            <Title>
              Monthly <Accent>Budget</Accent>
            </Title>

            <Subtitle>
              Keep your spending under control and
              stay on track.
            </Subtitle>
          </div>
        </HeaderLeft>

        <MonthBadge>
          <span>MONTH</span>
          August 2026
        </MonthBadge>
      </Header>

      {/* =================================================
          MAIN BUDGET CARD
      ================================================= */}

      <BudgetHero>
        <Glow />

        <BudgetHeroTop>
          <div>
            <HeroLabel>
              MONTHLY SPENDING LIMIT
            </HeroLabel>

            {isEditing ? (
              <EditWrapper>
                <Currency>$</Currency>

                <BudgetInput
                  value={budgetInput}
                  onChange={(event) =>
                    setBudgetInput(event.target.value)
                  }
                  type="number"
                  min="1"
                  autoFocus
                />

                <SaveButton
                  onClick={handleSaveBudget}
                >
                  Save
                </SaveButton>
              </EditWrapper>
            ) : (
              <HeroBudget>
                ${monthlyBudget.toLocaleString()}
              </HeroBudget>
            )}
          </div>

          {!isEditing && (
            <EditButton
              onClick={() => {
                setBudgetInput(
                  String(monthlyBudget)
                );
                setIsEditing(true);
              }}
            >
              <Pencil size={14} />
              Edit Budget
            </EditButton>
          )}
        </BudgetHeroTop>

        {/* Progress */}

        <BudgetProgressArea>
          <ProgressTop>
            <ProgressText>
              <strong>
                ${totalSpent.toLocaleString()}
              </strong>{" "}
              spent
            </ProgressText>

            <ProgressPercent
              $danger={actualPercentage >= 80}
            >
              {Math.round(actualPercentage)}%
            </ProgressPercent>
          </ProgressTop>

          <ProgressTrack>
            <ProgressFill
              $danger={actualPercentage >= 100}
              $warning={
                actualPercentage >= 80 &&
                actualPercentage < 100
              }
              style={{
                width: `${spentPercentage}%`,
              }}
            />
          </ProgressTrack>

          <ProgressBottom>
            <span>
              $0
            </span>

            <span>
              ${monthlyBudget.toLocaleString()}
            </span>
          </ProgressBottom>
        </BudgetProgressArea>

        {/* Status */}

        <BudgetStatus
          $danger={remaining < 0}
        >
          {remaining < 0 ? (
            <>
              <AlertTriangle size={16} />
              <span>
                You've exceeded your budget by{" "}
                <strong>
                  $
                  {Math.abs(
                    remaining
                  ).toLocaleString()}
                </strong>
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 size={16} />
              <span>
                You have{" "}
                <strong>
                  ${remaining.toLocaleString()}
                </strong>{" "}
                remaining this month
              </span>
            </>
          )}
        </BudgetStatus>
      </BudgetHero>

      {/* =================================================
          STAT CARDS
      ================================================= */}

      <StatsGrid>
        <StatCard>
          <StatTop>
            <StatIcon $green>
              <TrendingUp size={19} />
            </StatIcon>

            <StatTag $green>
              INCOME
            </StatTag>
          </StatTop>

          <StatLabel>Total Income</StatLabel>

          <StatValue $green>
            +${totalIncome.toLocaleString()}
          </StatValue>

          <StatFooter>
            Money received this month
          </StatFooter>
        </StatCard>

        <StatCard>
          <StatTop>
            <StatIcon $red>
              <TrendingDown size={19} />
            </StatIcon>

            <StatTag $red>
              SPENT
            </StatTag>
          </StatTop>

          <StatLabel>Total Expenses</StatLabel>

          <StatValue $red>
            -${totalSpent.toLocaleString()}
          </StatValue>

          <StatFooter>
            Across {expenseTransactions.length}{" "}
            transactions
          </StatFooter>
        </StatCard>

        <StatCard>
          <StatTop>
            <StatIcon>
              <Wallet size={19} />
            </StatIcon>

            <StatTag>
              REMAINING
            </StatTag>
          </StatTop>

          <StatLabel>Budget Remaining</StatLabel>

          <StatValue
            $danger={remaining < 0}
          >
            $
            {Math.abs(
              remaining
            ).toLocaleString()}
          </StatValue>

          <StatFooter>
            {remaining < 0
              ? "Over budget"
              : "Available to spend"}
          </StatFooter>
        </StatCard>
      </StatsGrid>

      {/* =================================================
          CONTENT GRID
      ================================================= */}

      <ContentGrid>
        {/* CATEGORY BREAKDOWN */}

        <Panel>
          <PanelHeader>
            <div>
              <PanelTitle>
                Spending by Category
              </PanelTitle>

              <PanelSubtitle>
                Where your money is going
              </PanelSubtitle>
            </div>

            <PanelIcon>
              <Receipt size={18} />
            </PanelIcon>
          </PanelHeader>

          {categoryData.length === 0 ? (
            <EmptyState>
              <CircleDollarSign size={30} />

              <strong>
                No expenses yet
              </strong>

              <span>
                Add transactions to see your
                category breakdown.
              </span>
            </EmptyState>
          ) : (
            <CategoryList>
              {categoryData
                .slice(0, 6)
                .map((category, index) => (
                  <CategoryItem
                    key={category.name}
                  >
                    <CategoryTop>
                      <CategoryInfo>
                        <CategoryIcon
                          $index={index}
                        >
                          {getCategoryIcon(
                            category.name
                          )}
                        </CategoryIcon>

                        <div>
                          <CategoryName>
                            {category.name}
                          </CategoryName>

                          <CategoryPercentage>
                            {Math.round(
                              category.percentage
                            )}
                            % of spending
                          </CategoryPercentage>
                        </div>
                      </CategoryInfo>

                      <CategoryAmount>
                        $
                        {category.amount.toLocaleString()}
                      </CategoryAmount>
                    </CategoryTop>

                    <CategoryTrack>
                      <CategoryFill
                        $index={index}
                        style={{
                          width: `${Math.min(
                            category.percentage,
                            100
                          )}%`,
                        }}
                      />
                    </CategoryTrack>
                  </CategoryItem>
                ))}
            </CategoryList>
          )}
        </Panel>

        {/* BUDGET INSIGHTS */}

        <Panel>
          <PanelHeader>
            <div>
              <PanelTitle>
                Budget Insights
              </PanelTitle>

              <PanelSubtitle>
                Quick look at your spending
              </PanelSubtitle>
            </div>

            <PanelIcon>
              <Target size={18} />
            </PanelIcon>
          </PanelHeader>

          <InsightList>
            {/* Highest spending */}

            <InsightCard>
              <InsightIcon $red>
                <TrendingDown size={17} />
              </InsightIcon>

              <InsightContent>
                <InsightLabel>
                  HIGHEST SPENDING
                </InsightLabel>

                <InsightValue>
                  {highestCategory
                    ? highestCategory.name
                    : "No data"}
                </InsightValue>

                {highestCategory && (
                  <InsightDescription>
                    $
                    {highestCategory.amount.toLocaleString()}{" "}
                    spent
                  </InsightDescription>
                )}
              </InsightContent>
            </InsightCard>

            {/* Budget status */}

            <InsightCard>
              <InsightIcon
                $green={remaining >= 0}
                $red={remaining < 0}
              >
                {remaining >= 0 ? (
                  <CheckCircle2 size={17} />
                ) : (
                  <AlertTriangle size={17} />
                )}
              </InsightIcon>

              <InsightContent>
                <InsightLabel>
                  BUDGET STATUS
                </InsightLabel>

                <InsightValue>
                  {remaining >= 0
                    ? "On Track"
                    : "Over Budget"}
                </InsightValue>

                <InsightDescription>
                  {remaining >= 0
                    ? "Your spending is within the limit."
                    : "Consider reducing upcoming expenses."}
                </InsightDescription>
              </InsightContent>
            </InsightCard>

            {/* Spending ratio */}

            <InsightCard>
              <InsightIcon>
                <CircleDollarSign size={17} />
              </InsightIcon>

              <InsightContent>
                <InsightLabel>
                  SPENDING RATIO
                </InsightLabel>

                <InsightValue>
                  {Math.round(
                    actualPercentage
                  )}
                  %
                </InsightValue>

                <InsightDescription>
                  of your monthly budget used
                </InsightDescription>
              </InsightContent>
            </InsightCard>
          </InsightList>

          {/* Mini recommendation */}

          <Recommendation>
            <RecommendationIcon>
              <ArrowUpRight size={16} />
            </RecommendationIcon>

            <div>
              <RecommendationTitle>
                Smart Budget Tip
              </RecommendationTitle>

              <RecommendationText>
                {remaining >= 0
                  ? `Try keeping at least $${Math.round(
                      monthlyBudget * 0.1
                    ).toLocaleString()} as an emergency buffer.`
                  : "Your current spending has crossed the monthly limit. Review your highest spending category first."}
              </RecommendationText>
            </div>
          </Recommendation>
        </Panel>
      </ContentGrid>
    </Page>
  );
};

export default Budget;

/* =====================================================
   PAGE
===================================================== */

const Page = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 34px 85px 70px;

  color: #f4f4f7;
  // background-color: #0d0d11;

  @media (max-width: 700px) {
    padding: 24px 12px 50px;
  }
`;

/* =====================================================
   HEADER
===================================================== */

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  margin-bottom: 22px;

  @media (max-width: 650px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const PageIcon = styled.div`
  width: 48px;
  height: 48px;

  display: grid;
  place-items: center;

  border-radius: 15px;

  color: #b8b1ff;

  background: linear-gradient(
    135deg,
    rgba(102, 95, 224, 0.22),
    rgba(102, 95, 224, 0.08)
  );

  border: 1px solid
    rgba(135, 127, 255, 0.2);
`;

const Eyebrow = styled.div`
  margin-bottom: 5px;

  font-size: 9px;
  font-weight: 700;

  letter-spacing: 2px;

  color: #8f8f9c;
`;

const Title = styled.h1`
  margin: 0;

  font-size: 27px;
  font-weight: 650;

  letter-spacing: -0.8px;

  color: #19194b;
`;

const Accent = styled.span`
  color: #211a70;
`;

const Subtitle = styled.p`
  margin: 6px 0 0;

  font-size: 12px;

  color: #151516;
`;

const MonthBadge = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  padding: 10px 15px;

  border-radius: 12px;

  background: #a1a2a5;

  border: 1px solid #d1d1d3;

  color: #0c0c0d;

  font-size: 11px;

  span {
    font-size: 8px;
    letter-spacing: 1.5px;
    color: #4857aa;
  }
`;

/* =====================================================
   HERO
===================================================== */

const BudgetHero = styled.section`
  position: relative;

  padding: 27px 29px;

  margin-bottom: 18px;

  overflow: hidden;

  border-radius: 22px;

  background:
    radial-gradient(
      circle at 85% 15%,
      rgba(102, 95, 224, 0.2),
      transparent 35%
    ),
    linear-gradient(
      135deg,
      #17181d,
      #202128
    );

  border: 1px solid #303139;

  box-shadow:
    0 20px 55px
      rgba(0, 0, 0, 0.2);

  @media (max-width: 600px) {
    padding: 22px;
  }
`;

const Glow = styled.div`
  position: absolute;

  width: 230px;
  height: 230px;

  right: -90px;
  bottom: -130px;

  border-radius: 50%;

  background: rgba(102, 95, 224, 0.12);

  filter: blur(20px);

  pointer-events: none;
`;

const BudgetHeroTop = styled.div`
  position: relative;
  z-index: 1;

  display: flex;
  align-items: flex-start;
  justify-content: space-between;

  gap: 20px;
`;

const HeroLabel = styled.div`
  font-size: 9px;

  letter-spacing: 1.8px;

  color: #dadadf;
`;

const HeroBudget = styled.div`
  margin-top: 6px;

  font-size: 32px;
  font-weight: 700;

  letter-spacing: -1px;

  color: #ffffff;
`;

const EditButton = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;

  padding: 9px 12px;

  border: 1px solid #393a44;
  border-radius: 9px;

  background: #292a31;

  color: #c7c7cf;

  font-size: 10px;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: #33343d;
    color: white;
  }
`;

const EditWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  margin-top: 6px;
`;

const Currency = styled.span`
  font-size: 26px;
  font-weight: 700;

  color: #aaa3ff;
`;

const BudgetInput = styled.input`
  width: 150px;

  padding: 5px 8px;

  border: none;
  border-bottom: 1px solid #7770e8;

  outline: none;

  background: transparent;

  color: white;

  font-size: 28px;
  font-weight: 700;
`;

const SaveButton = styled.button`
  padding: 8px 13px;

  border: none;
  border-radius: 8px;

  background: #665fe0;

  color: white;

  font-size: 10px;
  font-weight: 600;

  cursor: pointer;

  &:hover {
    background: #756ef0;
  }
`;

/* =====================================================
   PROGRESS
===================================================== */

const BudgetProgressArea = styled.div`
  position: relative;
  z-index: 1;

  margin-top: 27px;
`;

const ProgressTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  margin-bottom: 9px;
`;

const ProgressText = styled.div`
  font-size: 11px;

  color: #90919b;

  strong {
    color: #f2f2f4;
    font-size: 12px;
  }
`;

const ProgressPercent = styled.div`
  font-size: 12px;
  font-weight: 700;

  color: ${({ $danger }) =>
    $danger ? "#ff7474" : "#aaa3ff"};
`;

const ProgressTrack = styled.div`
  width: 100%;
  height: 11px;

  overflow: hidden;

  border-radius: 99px;

  background: #34353c;
`;

const ProgressFill = styled.div`
  height: 100%;

  border-radius: inherit;

  background: ${({ $danger, $warning }) =>
    $danger
      ? "linear-gradient(90deg, #e05252, #ff7676)"
      : $warning
      ? "linear-gradient(90deg, #d49a3a, #f0bd62)"
      : "linear-gradient(90deg, #665fe0, #958eff)"};

  transition: width 0.6s ease;
`;

const ProgressBottom = styled.div`
  display: flex;
  justify-content: space-between;

  margin-top: 7px;

  font-size: 9px;

  color: #70717a;
`;

/* =====================================================
   STATUS
===================================================== */

const BudgetStatus = styled.div`
  position: relative;
  z-index: 1;

  display: flex;
  align-items: center;

  gap: 8px;

  margin-top: 20px;

  padding: 10px 12px;

  border-radius: 10px;

  background: ${({ $danger }) =>
    $danger
      ? "rgba(229, 83, 83, 0.09)"
      : "rgba(46, 174, 112, 0.09)"};

  border: 1px solid
    ${({ $danger }) =>
      $danger
        ? "rgba(229, 83, 83, 0.16)"
        : "rgba(46, 174, 112, 0.16)"};

  color: ${({ $danger }) =>
    $danger ? "#ff8989" : "#78d7a5"};

  font-size: 10px;

  strong {
    color: white;
  }
`;

/* =====================================================
   STATS
===================================================== */

const StatsGrid = styled.div`
  display: grid;

  grid-template-columns:
    repeat(3, minmax(0, 1fr));

  gap: 16px;

  margin-bottom: 18px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  padding: 20px;

  border-radius: 18px;

  background: #191a20;

  border: 1px solid #2b2c34;

  transition: 0.25s ease;

  &:hover {
    transform: translateY(-3px);

    border-color: #3b3c47;

    box-shadow:
      0 15px 35px
        rgba(0, 0, 0, 0.2);
  }
`;

const StatTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StatIcon = styled.div`
  width: 37px;
  height: 37px;

  display: grid;
  place-items: center;

  border-radius: 11px;

  background: ${({ $green, $red }) =>
    $green
      ? "rgba(46, 174, 112, 0.1)"
      : $red
      ? "rgba(229, 83, 83, 0.1)"
      : "rgba(102, 95, 224, 0.12)"};

  color: ${({ $green, $red }) =>
    $green
      ? "#58ca91"
      : $red
      ? "#ff6f6f"
      : "#aaa3ff"};
`;

const StatTag = styled.span`
  font-size: 8px;

  letter-spacing: 1.3px;

  color: ${({ $green, $red }) =>
    $green
      ? "#58ca91"
      : $red
      ? "#ff6f6f"
      : "#918aff"};
`;

const StatLabel = styled.div`
  margin-top: 18px;

  font-size: 11px;

  color: #858690;
`;

const StatValue = styled.div`
  margin-top: 5px;

  font-size: 24px;
  font-weight: 700;

  letter-spacing: -0.7px;

  color: ${({ $green, $red, $danger }) =>
    $green
      ? "#55ce91"
      : $red
      ? "#ff6868"
      : $danger
      ? "#ff6868"
      : "#f1f1f4"};
`;

const StatFooter = styled.div`
  margin-top: 8px;

  font-size: 9px;

  color: #696a74;
`;

/* =====================================================
   CONTENT
===================================================== */

const ContentGrid = styled.div`
  display: grid;

  grid-template-columns: 1.15fr 0.85fr;

  gap: 18px;

  @media (max-width: 950px) {
    grid-template-columns: 1fr;
  }
`;

/* =====================================================
   PANEL
===================================================== */

const Panel = styled.div`
  padding: 23px;

  border-radius: 19px;

  background: #191a20;

  border: 1px solid #2b2c34;

  box-shadow:
    0 10px 35px
      rgba(0, 0, 0, 0.12);
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;

  margin-bottom: 22px;
`;

const PanelTitle = styled.h3`
  margin: 0;

  font-size: 16px;

  color: #f0f0f3;
`;

const PanelSubtitle = styled.p`
  margin: 5px 0 0;

  font-size: 10px;

  color: #74757f;
`;

const PanelIcon = styled.div`
  width: 36px;
  height: 36px;

  display: grid;
  place-items: center;

  border-radius: 10px;

  background: #25262e;

  color: #aaa3ff;

  border: 1px solid #33343d;
`;

/* =====================================================
   CATEGORIES
===================================================== */

const CategoryList = styled.div`
  display: flex;

  flex-direction: column;

  gap: 18px;
`;

const CategoryItem = styled.div``;

const CategoryTop = styled.div`
  display: flex;

  align-items: center;
  justify-content: space-between;

  gap: 15px;

  margin-bottom: 9px;
`;

const CategoryInfo = styled.div`
  display: flex;

  align-items: center;

  gap: 10px;
`;

const CategoryIcon = styled.div`
  width: 35px;
  height: 35px;

  display: grid;
  place-items: center;

  flex-shrink: 0;

  border-radius: 10px;

  background: #24252d;

  color: ${({ $index }) => {
    const colors = [
      "#aaa3ff",
      "#58ca91",
      "#ff9f68",
      "#62b5ff",
      "#d58cff",
      "#ff7070",
    ];

    return colors[$index % colors.length];
  }};
`;

const CategoryName = styled.div`
  font-size: 11px;
  font-weight: 600;

  color: #dedee3;
`;

const CategoryPercentage = styled.div`
  margin-top: 3px;

  font-size: 9px;

  color: #70717b;
`;

const CategoryAmount = styled.div`
  font-size: 12px;
  font-weight: 650;

  color: #e9e9ed;
`;

const CategoryTrack = styled.div`
  width: 100%;
  height: 6px;

  overflow: hidden;

  border-radius: 99px;

  background: #2d2e35;
`;

const CategoryFill = styled.div`
  height: 100%;

  border-radius: inherit;

  background: ${({ $index }) => {
    const colors = [
      "linear-gradient(90deg, #665fe0, #9a93ff)",
      "linear-gradient(90deg, #2eae70, #69d59e)",
      "linear-gradient(90deg, #d87845, #ffad7c)",
      "linear-gradient(90deg, #428ccc, #70c2ff)",
      "linear-gradient(90deg, #a25ac7, #d18cf0)",
      "linear-gradient(90deg, #d84d4d, #ff7b7b)",
    ];

    return colors[$index % colors.length];
  }};

  transition: width 0.5s ease;
`;

/* =====================================================
   EMPTY STATE
===================================================== */

const EmptyState = styled.div`
  min-height: 220px;

  display: flex;
  align-items: center;
  justify-content: center;

  flex-direction: column;

  gap: 8px;

  text-align: center;

  color: #777883;

  svg {
    margin-bottom: 5px;

    color: #605a9c;
  }

  strong {
    font-size: 12px;

    color: #bdbdc5;
  }

  span {
    max-width: 230px;

    font-size: 10px;

    line-height: 1.6;
  }
`;

/* =====================================================
   INSIGHTS
===================================================== */

const InsightList = styled.div`
  display: flex;

  flex-direction: column;

  gap: 10px;
`;

const InsightCard = styled.div`
  display: flex;

  align-items: center;

  gap: 11px;

  padding: 12px;

  border-radius: 12px;

  background: #212229;

  border: 1px solid #2d2e36;
`;

const InsightIcon = styled.div`
  width: 34px;
  height: 34px;

  display: grid;
  place-items: center;

  flex-shrink: 0;

  border-radius: 9px;

  background: ${({ $green, $red }) =>
    $green
      ? "rgba(46, 174, 112, 0.1)"
      : $red
      ? "rgba(229, 83, 83, 0.1)"
      : "rgba(102, 95, 224, 0.1)"};

  color: ${({ $green, $red }) =>
    $green
      ? "#58ca91"
      : $red
      ? "#ff7070"
      : "#aaa3ff"};
`;

const InsightContent = styled.div`
  min-width: 0;
`;

const InsightLabel = styled.div`
  font-size: 7px;

  letter-spacing: 1.4px;

  color: #6f7079;
`;

const InsightValue = styled.div`
  margin-top: 3px;

  font-size: 12px;
  font-weight: 650;

  color: #e5e5e9;
`;

const InsightDescription = styled.div`
  margin-top: 2px;

  font-size: 9px;

  color: #777882;
`;

/* =====================================================
   RECOMMENDATION
===================================================== */

const Recommendation = styled.div`
  display: flex;

  gap: 10px;

  margin-top: 16px;

  padding: 13px;

  border-radius: 12px;

  background:
    linear-gradient(
      135deg,
      rgba(102, 95, 224, 0.13),
      rgba(102, 95, 224, 0.04)
    );

  border: 1px solid
    rgba(102, 95, 224, 0.18);
`;

const RecommendationIcon = styled.div`
  width: 29px;
  height: 29px;

  display: grid;
  place-items: center;

  flex-shrink: 0;

  border-radius: 8px;

  background: rgba(102, 95, 224, 0.16);

  color: #aaa3ff;
`;

const RecommendationTitle = styled.div`
  font-size: 10px;
  font-weight: 650;

  color: #d8d5ff;
`;

const RecommendationText = styled.div`
  margin-top: 4px;

  font-size: 9px;

  line-height: 1.5;

  color: #858691;
`;

/* =====================================================
   LOADING
===================================================== */

const Loading = styled.div`
  min-height: 300px;

  display: flex;
  align-items: center;
  justify-content: center;

  gap: 10px;

  color: #a5a5ae;

  font-size: 13px;
`;

const LoadingSpinner = styled.div`
  width: 16px;
  height: 16px;

  border: 2px solid #33343d;
  border-top-color: #8179ee;

  border-radius: 50%;

  animation: spin 0.7s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

/* =====================================================
   ERROR
===================================================== */

const ErrorMessage = styled.div`
  margin: 30px;

  padding: 18px;

  display: flex;
  align-items: center;

  gap: 10px;

  border-radius: 13px;

  background: #251a1d;

  border: 1px solid #4b292d;

  color: #ff7777;

  font-size: 12px;
`;