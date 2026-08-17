import styled, { keyframes } from "styled-components";

/* =========================================================
   BLOOM ANIMATIONS
========================================================= */
const floatGlow1 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.15; }
  50% { transform: translate(30px, 20px) scale(1.1); opacity: 0.25; }
`;

const floatGlow2 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.12; }
  50% { transform: translate(-25px, -30px) scale(1.15); opacity: 0.22; }
`;

const floatGlow3 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.1; }
  50% { transform: translate(20px, -25px) scale(1.08); opacity: 0.2; }
`;

const floatGlow4 = keyframes`
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.14; }
  50% { transform: translate(-30px, 25px) scale(1.12); opacity: 0.24; }
`;

/* =========================================================
   LAYOUT COMPONENTS WITH 4 ANIMATED BLOOMS
========================================================= */
export const AppLayout = styled.div`
  width: 100%;
  min-height: 100vh;
  background-color: #efeff7;
  color: #f3f3f5;

  margin: 0;
  padding: 0;
  box-sizing: border-box;

  position: relative;
  overflow-x: hidden;

  /* 1. Top-Left Orange Glow */
  &::before {
    content: "";
    position: fixed;
    top: -120px;
    left: -80px;
    width: 450px;
    height: 450px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 102, 0, 0.4) 0%, rgba(9, 9, 12, 0) 70%);
    pointer-events: none;
    z-index: 0;
    animation: ${floatGlow1} 12s ease-in-out infinite;
  }

  /* 2. Top-Right Soft Amber Glow */
  &::after {
    content: "";
    position: fixed;
    top: 5%;
    right: -100px;
    width: 480px;
    height: 480px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 136, 0, 0.35) 0%, rgba(9, 9, 12, 0) 70%);
    pointer-events: none;
    z-index: 0;
    animation: ${floatGlow2} 15s ease-in-out infinite;
  }
`;

export const MainContent = styled.main`
  width: 100%;
  min-height: calc(100vh - 80px);
  background-color: transparent;

  margin: 0;
  padding: 0;
  box-sizing: border-box;

  position: relative;
  z-index: 1;

  /* 3. Mid-Left Warm Flame Glow */
  &::before {
    content: "";
    position: fixed;
    top: 50%;
    left: 15%;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 85, 0, 0.28) 0%, rgba(9, 9, 12, 0) 70%);
    pointer-events: none;
    z-index: 0;
    animation: ${floatGlow3} 18s ease-in-out infinite;
  }

  /* 4. Bottom-Right Vibrant Orange Glow */
  &::after {
    content: "";
    position: fixed;
    bottom: -100px;
    right: 10%;
    width: 520px;
    height: 520px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 115, 0, 0.32) 0%, rgba(9, 9, 12, 0) 70%);
    pointer-events: none;
    z-index: 0;
    animation: ${floatGlow4} 14s ease-in-out infinite;
  }
`;