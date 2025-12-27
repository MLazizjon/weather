import styled from "styled-components";

export const SidebarSection = styled.div`
  position: fixed;
  top: 0;
  left: ${({ open }) => (open ? "0" : "-270px")};
  width: 270px;
  height: 100%;
  background: #f8f9fa;
  padding: 20px 15px;
  box-shadow: 2px 0 15px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  z-index: 1500;
  display: flex;
  flex-direction: column;
  gap: 40px;
  overflow-y: auto;

  .boxs {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  @media (min-width: 900px) {
    left: 0 !important;
  }

  @media (max-width: 500px) {
    width: 220px;
  }

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 6px;
  }
`;

export const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #0f172a;
  text-align: center;
  margin-bottom: 20px;
`;

export const Item = styled.div`
  padding: 10px 12px;
  background: #ffffff;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 500;
  color: #1e293b;
  border-left: 4px solid transparent;
  transition: 0.25s ease;

  &:hover {
    background: #e2e8f0;
    border-left: 4px solid #3b82f6;
    color: #1e3a8a;
  }

  &.active {
    background: #3b82f6;
    color: white;
    border-left: 4px solid #1e40af;
  }

  @media (max-width: 500px) {
    font-size: 14px;
    padding: 8px 10px;
  }
`;
