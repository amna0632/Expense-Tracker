import { useRef, useState } from "react";
import styled from "styled-components";

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
 
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const Label = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: #3d3e43;
`;

const Input = styled.input`
  width: 100%;
  padding: 11px 13px;

  border: 1px solid #e3e4e7;
  border-radius: 10px;

  outline: none;

  font-size: 13px;

  background: #ffffff;

  &:focus {
    border-color: #665fe0;
    box-shadow: 0 0 0 3px rgba(102, 95, 224, 0.08);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 11px 13px;

  border: 1px solid #e3e4e7;
  border-radius: 10px;

  outline: none;

  font-size: 13px;

  background: #ffffff;

  &:focus {
    border-color: #cc7817;
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;

const Button = styled.button`
  width: 100%;

  padding: 12px;

  border: none;
  border-radius: 11px;

  background: #c3960f;
  color: black ;

  font-size: 13px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: #b8d04e;
  }
`;

const ExpenseForm = ({ onSubmit }) => {
  const titleRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "Shopping",
    paymentMethod: "Credit Card",
    date: new Date().toISOString().split("T")[0],
    amount: "",
    type: "expense",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.amount ||
      Number(formData.amount) <= 0
    ) {
      return;
    }

    await onSubmit({
      ...formData,
      title: formData.title.trim(),
      amount: Number(formData.amount),
    });

    setFormData({
      title: "",
      category: "Shopping",
      paymentMethod: "Credit Card",
      date: new Date().toISOString().split("T")[0],
      amount: "",
      type: "expense",
    });

    titleRef.current?.focus();
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Field>
        <Label>Transaction</Label>

        <Input
          ref={titleRef}
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Grocery Shopping"
          required
        />
      </Field>

      <Row>
        <Field>
          <Label>Type</Label>

          <Select
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </Select>
        </Field>

        <Field>
          <Label>Amount</Label>

          <Input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="0"
            min="1"
            step="0.01"
            required
          />
        </Field>
      </Row>

      <Row>
        <Field>
          <Label>Category</Label>

          <Select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Shopping">Shopping</option>
            <option value="Transportation">
              Transportation
            </option>
            <option value="Entertainment">
              Entertainment
            </option>
            <option value="Bills & Utilities">
              Bills & Utilities
            </option>
            <option value="Food">Food</option>
            <option value="Healthcare">
              Healthcare
            </option>
            <option value="Education">
              Education
            </option>
            <option value="Freelance">
              Freelance
            </option>
            <option value="Other">Other</option>
          </Select>
        </Field>

        <Field>
          <Label>Payment Method</Label>

          <Select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option value="Credit Card">
              Credit Card
            </option>

            <option value="Bank Account">
              Bank Account
            </option>

            <option value="Cash">
              Cash
            </option>

            <option value="E-Wallet">
              E-Wallet
            </option>
          </Select>
        </Field>
      </Row>

      <Field>
        <Label>Date</Label>

        <Input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </Field>

      <Button type="submit">
        Add Transaction
      </Button>
    </Form>
  );
};

export default ExpenseForm;