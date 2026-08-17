import React from "react";
import styled from "styled-components";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const Card = styled.div`
  background: #121215;
  border: 1px solid #23232a;
  border-radius: 20px;
  padding: 24px;
  min-height: 260px;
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
  align-items: flex-start;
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

const Amount = styled.div`
  margin-top: 15px;
  font-size: 32px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -1px;
`;

const ChartWrapper = styled.div`
  width: 100%;
  height: 155px;
  margin-top: 15px;
`;

const CustomTooltipContainer = styled.div`
  background: #1a1a20;
  border: 1px solid #ff6b00;
  border-radius: 10px;
  padding: 8px 12px;
  box-shadow: 0 8px 24px rgba(255, 107, 0, 0.25);

  p {
    margin: 0;
  }

  .name {
    color: #a0a0ab;
    font-size: 11px;
    font-weight: 500;
  }

  .value {
    color: #ff6b00;
    font-size: 14px;
    font-weight: 700;
    margin-top: 2px;
  }
`;

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <CustomTooltipContainer>
        <p className="name">{payload[0].payload.fullName}</p>
        <p className="value">${payload[0].value.toLocaleString()}</p>
      </CustomTooltipContainer>
    );
  }
  return null;
};

export const ExpenseChart = ({ expenses = [] }) => {
  const chartData = expenses
    .filter((item) => item.type === "expense")
    .map((item) => ({
      fullName: item.title,
      name: item.title ? item.title.slice(0, 5) : "Expense",
      amount: Number(item.amount) || 0,
    }));

  const total = expenses
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  return (
    <Card>
      <Header>
        <TitleGroup>
          <Title>Expense Overview</Title>
          <Subtitle>Your spending activity this month</Subtitle>
        </TitleGroup>
      </Header>

      <Amount>${total.toLocaleString()}</Amount>

      <ChartWrapper>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="neonOrange" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF6B00" stopOpacity={1} />
                <stop offset="100%" stopColor="#FF8800" stopOpacity={0.2} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#23232a"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#71717a" }}
            />

            <YAxis hide />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: "rgba(255, 107, 0, 0.05)" }}
            />

            <Bar
              dataKey="amount"
              fill="url(#neonOrange)"
              radius={[8, 8, 0, 0]}
              barSize={32}
            >
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  style={{
                    filter: "drop-shadow(0px 4px 10px rgba(255, 107, 0, 0.35))",
                    cursor: "pointer",
                  }}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </Card>
  );
};

export default ExpenseChart;