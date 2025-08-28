import styled from 'styled-components';
import { color } from 'src/common/utils/styles';

export const Section = styled.section`
  position: relative;
  padding: 60px 20px;
`;

export const Background = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
`;

export const BgText = styled.span`
  font-family: 'HolidayMaria', cursive;
  font-size: clamp(60px, 10vw, 120px);
  color: ${color.wine};
  opacity: 0.2;
  white-space: nowrap;

  &:nth-child(2) {
    transform: translateX(25%);
  }

  &:nth-child(3) {
    transform: translateX(-25%);
  }
`;

export const Card = styled.div`
  background-color: ${color.white};
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

export const Image = styled.img`
  width: 100%;
  border-radius: 8px;
`;

export const Text = styled.p`
  margin-top: 20px;
  color: ${color.gray600};
  font-size: 0.9rem;
  line-height: 1.5rem;
`;

