import React from "react";
import styled from "styled-components";
import { Target } from "lucide-react";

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

const IconBox = styled.div`
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: #ff6b00;
  background: rgba(255, 107, 0, 0.12);
  border: 1px solid rgba(255, 107, 0, 0.25);
  box-shadow: 0 0 15px rgba(255, 107, 0, 0.15);
`;

const Title = styled.h3`
  margin: 16px 0 3px;
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
`;

const Subtitle = styled.p`
  margin: 0;
  color: #71717a;
  font-size: 12px;
`;

const Amount = styled.div`
  margin-top: 18px;
  font-size: 32px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -1px;
`;

const ProgressTrack = styled.div`
  height: 10px;
  margin-top: 16px;
  overflow: hidden;
  border-radius: 20px;
  background: #1a1a20;
  border: 1px solid #23232a;
`;

const Progress = styled.div`
  width: ${({ $percentage }) => `${Math.min($percentage, 100)}%`};
  height: 100%;
  border-radius: inherit;
  background: ${({ $percentage }) =>
    $percentage > 90
      ? "linear-gradient(90deg, #ef4444 0%, #f87171 100%)"
      : "linear-gradient(90deg, #ff6b00 0%, #ff8800 100%)"};
  box-shadow: ${({ $percentage }) =>
    $percentage > 90
      ? "0 0 12px rgba(239, 68, 68, 0.5)"
      : "0 0 12px rgba(255, 107, 0, 0.5)"};
  transition: width 0.4s ease;
`;

const Stats = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 12px;

  span {
    color: #71717a;
  }

  strong {
    color: ${({ $isOver }) => ($isOver ? "#ef4444" : "#10b981")};
    font-weight: 700;
  }
`;

export const BudgetCard = ({ budget = 0, spent = 0 }) => {
  const percentage =
    budget === 0 ? 0 : Math.round((spent / budget) * 100);

  const remaining = Math.max(budget - spent, 0);
  const isOver = spent > budget;

  return (
    <Card>
      <IconBox>
        <Target size={20} />
      </IconBox>

      <Title>Monthly Budget</Title>

      <Subtitle>Your spending limit for this month</Subtitle>

      <Amount>${spent.toLocaleString()}</Amount>

      <Subtitle style={{ marginTop: "4px" }}>
        of ${budget.toLocaleString()} budget
      </Subtitle>

      <ProgressTrack>
        <Progress $percentage={percentage} />
      </ProgressTrack>

      <Stats $isOver={isOver}>
        <span>{percentage}% used</span>

        <strong>
          {isOver
            ? `$${(spent - budget).toLocaleString()} over budget`
            : `$${remaining.toLocaleString()} left`}
        </strong>
      </Stats>
    </Card>
  );
};

export default BudgetCard;