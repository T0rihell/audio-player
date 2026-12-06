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
  flex: 1;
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
export const TrackRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const DeleteButton = styled.button`
  background: #fce1eb;
  color: #ad3868;
  border: none;
  border-radius: 10px;
  padding: 10px 15px;
  font-size: 22px;
  cursor: pointer;

  &:hover {
    background: #f2b7ce;
  }
`;