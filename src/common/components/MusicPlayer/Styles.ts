import styled, { keyframes, css } from 'styled-components';

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(219, 114, 144, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(219, 114, 144, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(219, 114, 144, 0);
  }
`;

export const Container = styled.div<{ playing: boolean }>`
  position: fixed;
  bottom: 5vh;
  right: max(min(3vw, 10px), calc(50vw + min(3vw, 10px) - 225px));
  z-index: 10;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;

  & > div {
    margin: 0;
  }
  ${({ playing }) =>
    playing &&
    css`
      animation: ${pulse} 1.5s ease-in-out infinite;
    `};
`;
