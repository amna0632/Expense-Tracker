import styled, { keyframes } from "styled-components";

/* =========================================================
   BLOOM ANIMATIONS
========================================================= */
const pulseBloom1 = keyframes`
  0%, 100% { transform: scale(1) translate(0, 0); opacity: 0.35; }
  50% { transform: scale(1.15) translate(15px, -10px); opacity: 0.55; }
`;

const pulseBloom2 = keyframes`
  0%, 100% { transform: scale(1) translate(0, 0); opacity: 0.25; }
  50% { transform: scale(1.2) translate(-20px, 15px); opacity: 0.45; }
`;

/* =========================================================
   HEADER STYLES
========================================================= */
export const HeaderWrapper = styled.header`
  position: relative;
  overflow: hidden;

  min-height: 330px;
  padding: 22px 34px 0;

  color: white;

  background: linear-gradient(135deg, #0a0a0d 0%, #121218 60%, #0a0a0d 100%);
  border-radius: 0 0 30px 30px;
  border-bottom: 1px solid rgba(255, 102, 0, 0.15);

  /* Top-Right Vibrant Orange Bloom */
  &::before {
    content: "";
    position: absolute;
    top: -80px;
    right: -60px;
    width: 380px;
    height: 380px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(255, 102, 0, 0.35) 0%,
      rgba(255, 136, 0, 0.1) 45%,
      transparent 70%
    );
    filter: blur(20px);
    pointer-events: none;
    z-index: 1;
    animation: ${pulseBloom1} 8s ease-in-out infinite;
  }

  /* Bottom-Left Ambient Glow */
  &::after {
    content: "";
    position: absolute;
    bottom: -100px;
    left: 10%;
    width: 420px;
    height: 420px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(255, 85, 0, 0.25) 0%,
      rgba(18, 18, 24, 0) 70%
    );
    filter: blur(30px);
    pointer-events: none;
    z-index: 1;
    animation: ${pulseBloom2} 11s ease-in-out infinite;
  }

  @media (max-width: 768px) {
    min-height: auto;
    padding: 18px 18px 25px;
    border-radius: 0 0 22px 22px;
  }
`;

export const HeaderBackground = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;

  opacity: 0.18;
  pointer-events: none;

  background: repeating-radial-gradient(
    ellipse at 30% 40%,
    transparent 0,
    transparent 35px,
    rgba(255, 102, 0, 0.08) 37px,
    transparent 40px
  );
`;

export const HeaderTop = styled.div`
  position: relative;
  z-index: 2;

  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const BrandIcon = styled.div`
  width: 28px;
  height: 28px;

  display: grid;
  place-items: center;

  border: 1px solid rgba(255, 102, 0, 0.4);
  border-radius: 7px;

  background: rgba(255, 102, 0, 0.12);
  color: #ff7700;
  box-shadow: 0 0 12px rgba(255, 102, 0, 0.2);
`;

export const BrandText = styled.span`
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.2px;
  color: #f3f3f5;
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
`;

export const NotificationButton = styled.button`
  position: relative;

  width: 38px;
  height: 38px;

  display: grid;
  place-items: center;

  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 50%;

  color: white;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(8px);

  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 102, 0, 0.15);
    border-color: rgba(255, 102, 0, 0.3);
  }

  span {
    position: absolute;
    top: 8px;
    right: 9px;

    width: 7px;
    height: 7px;

    border-radius: 50%;
    background: #ff6600;
    box-shadow: 0 0 8px #ff6600;
  }
`;

export const Profile = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;

  cursor: pointer;
`;

export const Avatar = styled.div`
  width: 34px;
  height: 34px;

  display: grid;
  place-items: center;

  border-radius: 50%;

  color: white;
  background: linear-gradient(135deg, #ff6600, #ff9900);
  box-shadow: 0 0 14px rgba(255, 102, 0, 0.4);

  font-size: 11px;
  font-weight: 700;
`;

export const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ProfileName = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #f3f3f5;
`;

export const ProfilePlan = styled.span`
  color: #ffaa55;
  font-size: 10px;
  font-weight: 500;
`;

export const HeaderBody = styled.div`
  position: relative;
  z-index: 2;

  min-height: 260px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 30px;
`;

export const DateRow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;

  margin-bottom: 12px;

  color: #a3a3b0;
  font-size: 12px;
`;

export const WelcomeText = styled.h1`
  margin: 0;

  font-size: clamp(36px, 4vw, 58px);
  line-height: 0.95;
  font-weight: 400;
  letter-spacing: -2px;
  color: #ffffff;
`;

export const WelcomeName = styled.span`
  display: block;

  margin-top: 8px;

  font-family: Georgia, serif;
  font-style: italic;
  font-weight: 400;
  background: linear-gradient(90deg, #ffffff, #ffaa66);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

export const BudgetMiniCard = styled.div`
  width: 255px;

  padding: 18px;

  border: 1px solid rgba(255, 102, 0, 0.25);
  border-radius: 16px;

  background: rgba(20, 20, 26, 0.65);
  backdrop-filter: blur(16px);

  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.4),
    0 0 20px rgba(255, 102, 0, 0.1);

  @media (max-width: 650px) {
    display: none;
  }
`;

export const BudgetTitle = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: #f3f3f5;
`;

export const BudgetMonth = styled.div`
  margin-top: 3px;

  color: #8e8e9e;
  font-size: 10px;
`;

export const BudgetAmount = styled.p`
  margin: 18px 0 9px;

  color: #a3a3b0;
  font-size: 11px;

  strong {
    color: white;
  }
`;

export const ProgressTrack = styled.div`
  height: 7px;

  overflow: hidden;

  border-radius: 20px;
  background: rgba(255, 255, 255, 0.08);
`;

export const ProgressBar = styled.div`
  width: ${({ $progress }) => `${$progress}%`};
  height: 100%;

  border-radius: inherit;
  background: linear-gradient(90deg, #50f63a, #ff9900);
  box-shadow: 0 0 10px rgba(255, 102, 0, 0.5);
`;

export const BudgetFooter = styled.div`
  display: flex;
  justify-content: space-between;

  margin-top: 7px;

  color: #a3a3b0;
  font-size: 10px;

  strong {
    color: white;
    font-size: 13px;
  }
`;