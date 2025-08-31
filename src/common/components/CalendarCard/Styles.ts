import styled from 'styled-components';
import { color } from 'src/common/utils/styles';

export const CalendarContainer = styled.div`
  display: flex;
  justify-content: center;
`;

export const CalendarTitle = styled.h4`
  margin: 10px 0px;

  font-size: 1.5rem;
  text-align: center;
`;

export const CalendarBody = styled.h4`
  margin: 0;

  font-size: 0.9rem;
  text-align: center;

  line-height: 1.5rem;
`;

export const EventChip = styled.div`
  margin: 0 auto 24px;
  padding: 24px 22px;
  border-radius: 22px;
  background: #f7f7fb; /* nền xám nhạt */
  text-align: center;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.04);
`;

export const Meta = styled.div`
  font-weight: 700;
  font-size: clamp(16px, 2.2vw, 20px);
  margin-bottom: 20px;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  column-gap: 24px;
  margin-bottom: 16px;
`;

export const Col = styled.div`
  font-weight: 700;
  font-size: clamp(18px, 2.5vw, 24px);
`;

export const Day = styled.div`
  font-family: 'Dancing Script', cursive;
  font-size: clamp(56px, 10vw, 88px);
  font-weight: 700;
  color: #e44188; /* highlight hồng */
  position: relative;
  padding: 0 5px;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 2px;
    height: 48px;
    background: #2e3f56;
    opacity: 0.85;
  }
  &::before {
    left: -24px;
  }
  &::after {
    right: -24px;
  }
`;

export const Venue = styled.div`
  font-weight: 800;
  font-size: clamp(20px, 3vw, 28px);
  margin-top: 12px;
`;

export const Lunar = styled.div`
  font-weight: 600;
  font-style: italic;
  margin-top: 8px;
  color: #3d3d3d;
  opacity: 0.85;
  font-size: clamp(14px, 2.2vw, 18px);
`;

export const CalendarButtonList = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
`;

export const AddToCalendarButton = styled.button`
  padding: 8px 16px;
  background: ${color.wine};
  color: ${color.white};
  border-radius: 8px;
  border: none;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
`;

export const CalendarLink = styled.a`
  padding: 8px 16px;
  background: ${color.wine};
  color: ${color.white};
  border-radius: 8px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
  text-align: center;
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const ModalContent = styled.div`
  background: ${color.white};
  padding: 20px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
