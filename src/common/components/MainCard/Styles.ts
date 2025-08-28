import styled from 'styled-components';
import { color } from 'src/common/utils/styles';

export const CardWrapper = styled.div`
  position: relative;
  border-left: 5px solid ${color.wine};
  padding-left: 20px;
`;

export const BackgroundText = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  text-align: center;
  font-family: 'Dancing Script', cursive;
  font-size: 3rem;
  color: ${color.wine};
  line-height: 1.2;
  opacity: 0.2;
  pointer-events: none;

  & span {
    display: block;
  }
`;

export const Frame = styled.div`
  position: relative;
  width: fit-content;
  margin: 40px auto 0;
  border: 6px solid ${color.wine};
  border-radius: 8px;
  overflow: hidden;
  background-color: ${color.white};

  &::before {
    content: '';
    position: absolute;
    top: -6px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 30px;
    background: ${color.white};
    border: 6px solid ${color.wine};
    border-bottom: none;
    border-radius: 0 0 30px 30px;
  }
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
