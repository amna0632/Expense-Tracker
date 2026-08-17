import styled from "styled-components";

export const PageWrapper = styled.main`
  width: 100%;
  // background-color: #0d0d11;
  min-height: calc(100vh - 80px);
  padding: 32px;
  box-sizing: border-box;

  /* Ambient Orange Glow / Bloom Effect */
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -100px;
    left: 20%;
    width: 350px;
    height: 350px;
    background: radial-gradient(
      circle,
      rgba(255, 102, 0, 0.12) 0%,
      rgba(13, 13, 17, 0) 70%
    );
    pointer-events: none;
    z-index: 0;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -50px;
    right: 10%;
    width: 400px;
    height: 400px;
    background: radial-gradient(
      circle,
      rgba(255, 102, 0, 0.08) 0%,
      rgba(13, 13, 17, 0) 70%
    );
    pointer-events: none;
    z-index: 0;
  }

  @media (max-width: 1200px) {
    padding: 24px;
  }

  @media (max-width: 768px) {
    padding: 18px;
  }
`;

export const DashboardGrid = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;

  /* Ensures content stays above background bloom effects */
  position: relative;
  z-index: 1;
`;

export const TopGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns:
    minmax(0, 1.5fr)
    minmax(0, 1.5fr)
    minmax(280px, 1fr);
  gap: 20px;
  align-items: stretch;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const BottomGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns:
    minmax(0, 2.2fr)
    minmax(280px, 1fr);
  gap: 20px;
  align-items: stretch;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;



