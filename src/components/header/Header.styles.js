import styled from "styled-components";

export const HeaderBox = styled.div`
  position: fixed;
  top: 0px;
  left: 270px;
  width: calc(100% - 270px);
  height: 60px;
  background: #ffffff;
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 0 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 2000;
  transition: 0.3s ease;

  @media (max-width: 900px) {
    left: 0;
    width: 100%;
  }

  @media (max-width: 500px) {
    padding: 0 10px;
  }

  input {
    width: 260px;
    padding: 8px 12px;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
    outline: none;
    font-size: 14px;
    transition: 0.2s;

    &:focus {
      border-color: #3b82f6;
      box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
    }

    @media (max-width: 900px) {
      width: 220px;
    }

    @media (max-width: 500px) {
      width: 160px;
      font-size: 13px;
    }
  }
`;
export const Burger = styled.div`
  font-size: 26px;
  cursor: pointer;
  color: #0f172a;
  display: none;

  @media (max-width: 900px) {
    display: block;
  }
`;

export const SuggestList = styled.div`
  position: absolute;
  top: 60px;
  left: 20px;
  width: 260px;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  z-index: 3000;

  @media (max-width: 900px) {
    left: 60px;
  }

  @media (max-width: 500px) {
    width: 200px;
    left: 10px;
  }
`;


export const SuggestItem = styled.div`
  padding: 10px 12px;
  font-size: 14px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #f1f5f9;
    color: #1d4ed8;
  }
`;
