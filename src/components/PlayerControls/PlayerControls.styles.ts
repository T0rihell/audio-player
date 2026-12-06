import styled from "styled-components";

export const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 20px 0;
`;

export const Button = styled.button`
  flex: 1;
  padding: 12px;
  background: #fce1eb;
  color: #ad3868;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #f5bbd2;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;