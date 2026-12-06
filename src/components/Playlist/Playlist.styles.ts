import styled from "styled-components";

export const List = styled.div`
  margin-top: 20px;
`;

export const ListTitle = styled.h2`
  color: #ad3868;
  font-size: 20px;
  margin-bottom: 15px;
`;

export const Track = styled.button<{ $active: boolean }>`
  display: block;
  width: 100%;
  padding: 12px;
  margin-bottom: 8px;
  text-align: left;
  overflow-wrap: anywhere;
  background: ${({ $active }) =>
    $active ? "#f5bbd2" : "#fff0f5"};
  color: #ad3868;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: #f5bbd2;
  }
`;