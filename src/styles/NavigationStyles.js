import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const NavigationWrapper = styled.div`
  position: relative;
  

  margin-top: -25px;

  display: flex;
  justify-content: center;
`;

export const NavigationInner = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;


  padding: 5px;

  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 999px;

  background: rgba(44, 44, 40, 0.9);
  backdrop-filter: blur(16px);

  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.18);

  @media (max-width: 800px) {
    width: calc(100% - 24px);

    overflow-x: auto;
    justify-content: flex-start;

    border-radius: 16px;
  }
`;

export const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 7px;

  padding: 10px 16px;

  border-radius: 999px;

  color: #aeb0b5;
  text-decoration: none;

  font-size: 12px;
  font-weight: 500;

  white-space: nowrap;

  transition: 0.2s ease;

  &:hover {
    color: white;
    background: rgba(255, 255, 255, 0.08);
  }

  &.active {
    color: #17181a;
    background: orange ;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.12);
  }

  @media (max-width: 600px) {
    padding: 9px 12px;
  }
`;