import React from "react";
import styled from "styled-components";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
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

const Title = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
`;

const Subtitle = styled.p`
  margin: 4px 0 10px;
  color: #71717a;
  font-size: 12px;
`;

const ChartWrapper = styled.div`
  width: 100%;
  height: 155px;
  margin: 5px 0;
`;

const CategoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
`;

const CategoryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;

  strong {
    color: #ffffff;
    font-weight: 700;
  }
`;

const CategoryName = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #a0a0ab;
`;

const Dot = styled.span`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  box-shadow: 0 0 10px ${({ $color }) => $color};
`;

const CustomTooltipContainer = styled.div`
  background: #1a1a20;
  border: 1px solid #ff6b00;
  border-radius: 8px;
  padding: 6px 12px;
  box-shadow: 0 6px 20px rgba(255, 107, 0, 0.3);

  p {
    margin: 0;
    font-size: 12px;
    color: #ffffff;
    font-weight: 600;
  }
`;

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <CustomTooltipContainer>
        <p>{`${payload[0].name}: $${payload[0].value.toLocaleString()}`}</p>
      </CustomTooltipContainer>
    );
  }
  return null;
};

export const CategoryBreakdown = ({ expenses = [] }) => {
  const categoryMap = {};

  expenses
    .filter((item) => item.type === "expense")
    .forEach((item) => {
      const cat = item.category || "General";
      if (!categoryMap[cat]) {
        categoryMap[cat] = 0;
      }
      categoryMap[cat] += Number(item.amount) || 0;
    });

  // Vibrant Multi-Color Palette (Orange Lead)
  const colors = [
    "#FF6B00", // Vibrant Neon Orange
    "#10B981", // Neon Emerald
    "#3B82F6", // Vivid Blue
    "#F59E0B", // Bright Amber
    "#EC4899", // Glowing Pink
    "#8B5CF6", // Electric Purple
  ];

  const data = Object.entries(categoryMap).map(([name, value], index) => ({
    name,
    value,
    color: colors[index % colors.length],
  }));

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card>
      <Title>Payment Breakdown</Title>
      <Subtitle>Overview of your spending by category</Subtitle>

      <ChartWrapper>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={data.length ? data : [{ name: "No Expenses", value: 1, color: "#23232a" }]}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={0} // Full Solid Pie Chart
              outerRadius={68}
              paddingAngle={2}
              stroke="#121215"
              strokeWidth={2}
            >
              {data.map((item, index) => (
                <Cell
                  key={index}
                  fill={item.color}
                  style={{
                    filter: `drop-shadow(0px 0px 8px ${item.color}90)`,
                    cursor: "pointer",
                  }}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </ChartWrapper>

      <CategoryList>
        {data.slice(0, 4).map((item) => {
          const percentage =
            total === 0 ? 0 : Math.round((item.value / total) * 100);

          return (
            <CategoryRow key={item.name}>
              <CategoryName>
                <Dot $color={item.color} />
                {item.name}
              </CategoryName>

              <strong>{percentage}%</strong>
            </CategoryRow>
          );
        })}
      </CategoryList>
    </Card>
  );
};

export default CategoryBreakdown;