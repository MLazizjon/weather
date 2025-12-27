import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  gap: 24px;
  padding: 87px 30px 30px;
  min-height: 100vh;
  background: #f1f5f9;
  margin-left: 270px;

  @media (max-width: 900px) {
    margin-left: 0;
    flex-direction: column;
  }

  @media (max-width: 500px) {
    padding: 80px 14px 20px;
  }
`;

export const Left = styled.div`
  flex: 2;
`;

export const Right = styled.div`
  flex: 1;
`;

export const City = styled.h2`
  font-size: 22px;
  font-weight: 500;
  color: #334155;
`;

export const Temp = styled.h1`
  font-size: 64px;
  font-weight: 700;
  margin: 10px 0 30px;
  color: #0f172a;

  @media (max-width: 500px) {
    font-size: 48px;
  }
`;

export const Card = styled.div`
  background: #ffffff;
  border-radius: 18px;
  padding: 20px;
  margin-bottom: 22px;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.08);

  h4 {
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    margin-bottom: 16px;
    color: #64748b;
  }
`;

export const Hourly = styled.div`
  display: flex;
  gap: 14px;
  overflow-x: auto;
  padding-bottom: 6px;

  &::-webkit-scrollbar {
    height: 5px;
  }
  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 10px;
  }
`;

export const Hour = styled.div`
  min-width: 82px;
  background: #f8fafc;
  border-radius: 16px;
  padding: 12px 8px;
  text-align: center;
  transition: 0.25s;

  &:hover {
    background: #e0f2fe;
  }

  span {
    display: block;
    font-size: 12px;
    color: #64748b;
  }

  img {
    width: 36px;
    height: 36px;
    margin: 6px auto;
  }

  b {
    font-size: 16px;
    font-weight: 600;
    color: #0f172a;
  }
`;

export const AirBox = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const AirItem = styled.div`
  background: #f8fafc;
  border-radius: 16px;
  padding: 14px;
  font-size: 13px;
  color: #475569;

  b {
    display: block;
    margin-top: 6px;
    font-size: 20px;
    font-weight: 600;
    color: #0f172a;
  }
`;

export const Week = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const Day = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f8fafc;
  border-radius: 16px;
  padding: 12px 14px;
  font-size: 14px;
  color: #334155;
  transition: 0.25s;

  &:hover {
    background: #e0f2fe;
  }

  span:first-child {
    width: 60px;
    opacity: 0.8;
  }

  img {
    width: 28px;
  }

  span:last-child {
    font-weight: 600;
    color: #0f172a;
  }
`;
