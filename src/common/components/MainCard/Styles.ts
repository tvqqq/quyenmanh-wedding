import styled from 'styled-components';
import { color } from 'src/common/utils/styles';

export const CardWrapper = styled.div`
  position: relative;
  border-left: 5px solid ${color.wine};
  padding-left: 20px;
  overflow: hidden;
`;

export const VideoWrapper = styled.div`
  position: relative;
`;

export const PlayButton = styled.a`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: ${color.wine};
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
`;

export const PlayIcon = styled.svg`
  width: 24px;
  height: 24px;
  fill: ${color.white};
`;

export const TopRings = styled.svg`
  position: absolute;
  top: 10px;
  right: 20px;
  width: 60px;
  height: 40px;
  stroke: ${color.wine};
  stroke-width: 2;
  fill: none;
`;

export const Curve = styled.svg`
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;

  & path {
    stroke: ${color.wine};
    stroke-width: 1;
    fill: none;
  }
`;

export const GuestHeading = styled.h2`
  font-family: 'Dancing Script', cursive;
  text-align: center;
  color: ${color.gray900};
  font-size: 2rem;
  margin-top: 20px;
  margin-bottom: 10px;
`;

export const GuestText = styled.p`
  text-align: center;
  margin: 0 20px 40px;
  font-size: 1rem;
  line-height: 1.4;
`;
