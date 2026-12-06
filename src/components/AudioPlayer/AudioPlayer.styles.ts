import styled from "styled-components";

export const Container = styled.main`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #fff0f5;
  padding: 20px;
`;

export const Player = styled.div`
  width: 100%;
  max-width: 420px;
  padding: 30px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 5px 20px #e9b9cd;
`;

export const Title = styled.h1`
  text-align: center;
  color: #ad3868;
  margin-bottom: 25px;
`;

export const MusicIcon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #fce1eb;
  color: #ad3868;
  font-size: 40px;
  border-radius: 50%;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #e4a7bf;
  border-radius: 8px;
  font-size: 15px;
  margin-bottom: 10px;
  outline-color: #ad3868;
`;

export const AddButton = styled.button`
  width: 100%;
  padding: 12px;
  background: #c95184;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  margin-bottom: 15px;

  &:hover {
    background: #ad3868;
  }
`;

export const FileInput = styled.input`
  width: 100%;
  color: #ad3868;
  margin-bottom: 20px;

  &::file-selector-button {
    padding: 10px;
    background: #fce1eb;
    color: #ad3868;
    border: none;
    border-radius: 8px;
    cursor: pointer;
  }
`;

export const CurrentTrack = styled.p`
  text-align: center;
  overflow-wrap: anywhere;
  color: #ad3868;
  font-weight: bold;
  margin-top: 10px;
`;

export const Message = styled.p`
  color: #c03965;
  text-align: center;
  font-size: 14px;
`;

export const Progress = styled.div`
  margin-top: 20px;
`;

export const ProgressRange = styled.input<{ $progress: number }>`
  appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 10px;
  cursor: pointer;

  background: ${({ $progress }) =>
    `linear-gradient(
      to right,
      #ad3868 ${$progress}%,
      #fce1eb ${$progress}%
    )`};

  &::-webkit-slider-thumb {
    appearance: none;
    width: 16px;
    height: 16px;
    background: #ad3868;
    border-radius: 50%;
  }

  &::-moz-range-thumb {
    width: 16px;
    height: 16px;
    background: #ad3868;
    border: none;
    border-radius: 50%;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

export const TimeRow = styled.div`
  display: flex;
  justify-content: space-between;
  color: #ad3868;
  font-size: 13px;
  margin-top: 8px;
`;