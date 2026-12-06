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
  width: 100%;
  box-sizing: border-box;
  padding-right: 35px;
  margin: 0;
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
  position: relative;
  width: 100%;
  margin-bottom: 8px;
`;

export const DeleteButton = styled.button`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);

  background: transparent;
  border: none;
  color: #ad3868;
  font-size: 18px;
  padding: 4px;
  cursor: pointer;

  &:hover {
    color: #7d2047;
  }
`;