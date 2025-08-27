import styled from 'styled-components';
import { color } from 'src/common/utils/styles';

export const Section = styled.div`
  position: relative;
  padding: 40px 20px;
  text-align: center;
`;

export const BackgroundText = styled.h1`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  font-family: 'HolidayMaria', cursive;
  font-size: clamp(60px, 10vw, 100px);
  color: ${color.wine};
  opacity: 0.2;
  white-space: nowrap;
  z-index: -1;
`;

export const Card = styled.div`
  background-color: ${color.white};
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
`;

export const Image = styled.img`
  width: 100%;
  border-radius: 10px;
`;

export const Text = styled.p`
  color: ${color.gray600};
  font-size: 0.9rem;
  line-height: 1.5rem;
`;
