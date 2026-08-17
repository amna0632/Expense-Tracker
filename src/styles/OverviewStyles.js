import styled from "styled-components";

export const HeaderRow = styled.div`
  width: 100%;

  display: flex;
  justify-content: space-between;
  align-items: center;

  gap: 20px;

  margin-bottom: 20px;

  h2 {
    margin: 0;

    font-size: 22px;
    color: #202126;
  }

  p {
    margin: 5px 0 0;

    color: #92949a;

    font-size: 12px;
  }

  @media (max-width: 650px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const AddButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 11px 17px;

  border: none;
  border-radius: 11px;

  background: #f16b0c;
  color: white;

  font-size: 12px;
  font-weight: 600;

  cursor: pointer;

  box-shadow: 0 5px 15px rgba(102, 95, 224, 0.2);

  transition: all 0.2s ease;

  &:hover {
    background: #f16b0c;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;