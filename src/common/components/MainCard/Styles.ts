import styled from 'styled-components';
import { color } from 'src/common/utils/styles';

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
