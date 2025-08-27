import styled from 'styled-components';

export const Container = styled.div`
  position: fixed;
  bottom: 5vh;
  left: max(min(3vw, 10px), calc(50vw - min(3vw, 10px) - 225px));
  z-index: 10;
`;
