import React from "react";
import styled from "styled-components";
import { ArrowUpRight } from "lucide-react";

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

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
`;

const Subtitle = styled.p`
  margin: 0;
  color: #71717a;
  font-size: 12px;
`;

const MoreButton = styled.button`
  width: 32px;
  height: 32px;
  border: 1px solid #23232a;
  border-radius: 10px;
  background: #1a1a20;
  color: #a0a0ab;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background: #252530;
    color: #ff6b00;
    border-color: #ff6b00;
  }
`;

const Balance = styled.div`
  margin-top: 18px;
  font-size: 38px;
  font-weight: 800;
  letter-spacing: -1.5px;
  color: #ffffff;
  text-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
`;

const Growth = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 6px;
  padding: 4px 8px;
  border-radius: 6px;
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
  font-size: 11px;
  font-weight: 600;
`;

const Metrics = styled.div`
  margin-top: 25px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const MetricHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 12px;

  span:first-child {
    color: #a0a0ab;
  }

  span:last-child {
    font-weight: 700;
    color: #ffffff;
  }
`;

const ProgressTrack = styled.div`
  width: 100%;
  height: 8px;
  overflow: hidden;
  border-radius: 20px;
  background: #1a1a20;
  border: 1px solid #23232a;
`;

const IncomeProgress = styled.div`
  width: 72%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #10b981 0%, #34d399 100%);
  box-shadow: 0 0 10px rgba(16, 185, 129, 0.4);
`;

const ExpenseProgress = styled.div`
  width: 58%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #ff6b00 0%, #ff8800 100%);
  box-shadow: 0 0 10px rgba(255, 107, 0, 0.4);
`;

const Recommendation = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 22px;
  padding: 12px 14px;
  border: 1px solid rgba(255, 107, 0, 0.2);
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(255, 107, 0, 0.05) 0%, rgba(18, 18, 21, 0.8) 100%);
  font-size: 11px;
  color: #a0a0ab;
`;

const AIIcon = styled.div`
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: 50%;
  color: #ffffff;
  background: linear-gradient(135deg, #ff6b00 0%, #ff8800 100%);
  box-shadow: 0 0 12px rgba(255, 107, 0, 0.5);
  font-size: 10px;
  font-weight: 800;
`;

const RecommendationText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong {
    color: #ffffff;
    font-size: 12px;
  }
`;

const BalanceCard = ({ balance = 0, income = 0, expenses = 0 }) => {
  return (
    <Card>
      <Header>
        <TitleGroup>
          <Title>My Balance</Title>
          <Subtitle>Monitoring your monthly financial activity</Subtitle>
        </TitleGroup>

        <MoreButton>•••</MoreButton>
      </Header>

      <Balance>${balance.toLocaleString()}</Balance>

      <Growth>
        <ArrowUpRight size={13} />
        +4.5% from last month
      </Growth>

      <Metrics>
        <div>
          <MetricHeader>
            <span>Total Income</span>
            <span>${income.toLocaleString()}</span>
          </MetricHeader>

          <ProgressTrack>
            <IncomeProgress />
          </ProgressTrack>
        </div>

        <div>
          <MetricHeader>
            <span>Total Outcome</span>
            <span>${expenses.toLocaleString()}</span>
          </MetricHeader>

          <ProgressTrack>
            <ExpenseProgress />
          </ProgressTrack>
        </div>
      </Metrics>

      <Recommendation>
        <AIIcon>AI</AIIcon>

        <RecommendationText>
          <strong>Smart Recommendation</strong>
          <span>
            Try setting a weekly spending limit to increase your savings.
          </span>
        </RecommendationText>
      </Recommendation>
    </Card>
  );
};

export default BalanceCard;