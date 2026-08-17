import styled from "styled-components";
import { X } from "lucide-react";

import ExpenseForm from "./ExpenseForm";

const Overlay = styled.div`
  position: fixed;
  inset: 0;

  z-index: 99999;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 20px;

  background: rgba(10, 10, 14, 0.55);

  backdrop-filter: blur(6px);
`;

const Modal = styled.div`
  width: 100%;
  max-width: 520px;

  max-height: 90vh;
  overflow-y: auto;

  padding: 24px;

  border-radius: 20px;

  background: #ffffff;
  

  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.25);
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  margin-bottom: 22px;
`;

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Title = styled.h2`
  margin: 0;

  font-size: 20px;
  color: #1c1d21;
`;

const Subtitle = styled.p`
  margin: 0;

  font-size: 11px;
  color: #92949a;
`;

const CloseButton = styled.button`
  width: 34px;
  height: 34px;

  display: grid;
  place-items: center;

  border: 1px solid #e7e7e9;
  border-radius: 9px;

  background: white;

  cursor: pointer;

  &:hover {
    background: #f5f5f6;
  }
`;

const ExpenseModal = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  if (!isOpen) {
    return null;
  }

  const handleSubmit = async (data) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={(event) => event.stopPropagation()}>
        <Header>
          <TitleGroup>
            <Title>Add Transaction</Title>

            <Subtitle>
              Add income or expense to your financial activity.
            </Subtitle>
          </TitleGroup>

          <CloseButton onClick={onClose}>
            <X size={17} />
          </CloseButton>
        </Header>

        <ExpenseForm onSubmit={handleSubmit} />
      </Modal>
    </Overlay>
  );
};

export default ExpenseModal;