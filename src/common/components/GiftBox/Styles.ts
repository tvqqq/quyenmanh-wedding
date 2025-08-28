import styled, { keyframes } from 'styled-components';
import { color } from 'src/common/utils/styles';

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
`;

const openGift = keyframes`
  from {
    transform: scaleY(0);
  }
  to {
    transform: scaleY(1);
  }
`;

const closeGift = keyframes`
  from {
    transform: scaleY(1);
  }
  to {
    transform: scaleY(0);
  }
`;

export const Section = styled.div`
  text-align: center;
`;

export const Title = styled.h2`
  margin-bottom: 10px;
`;

export const SubTitle = styled.p`
  font-size: 0.9rem;
  margin-bottom: 20px;
`;

export const IconButton = styled.button`
  border: none;
  background: ${color.brideColorLight};
  color: ${color.brideColor};
  padding: 20px;
  border-radius: 12px;
  cursor: pointer;
  animation: ${pulse} 2s infinite;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const ConfettiWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 999;
`;

export const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

export const ModalContent = styled.div`
  background: ${color.brideColorLight};
  padding: 20px;
  border-radius: 8px;
  width: 90%;
  max-width: 420px;
  position: relative;
  text-align: center;
  transform-origin: top;

  &::before,
  &::after {
    content: '';
    position: absolute;
    background: ${color.brideColor};
  }

  &::before {
    top: 0;
    bottom: 0;
    left: 50%;
    width: 10px;
    transform: translateX(-50%);
  }

  &::after {
    left: 0;
    right: 0;
    top: 40px;
    height: 10px;
  }

  &.open {
    animation: ${openGift} 0.3s forwards;
  }

  &.closing {
    animation: ${closeGift} 0.3s forwards;
  }
`;

export const Close = styled.span`
  position: absolute;
  top: 8px;
  right: 12px;
  font-size: 24px;
  cursor: pointer;
`;

export const ModalTitle = styled.h3`
  margin-top: 0;
`;

export const ModalText = styled.p`
  font-size: 0.9rem;
`;

export const QRGrid = styled.div`
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  margin-top: 20px;
`;

export const QRCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 10px;
`;

export const QRTitle = styled.h4`
  margin-bottom: 10px;
`;

export const QRImage = styled.img`
  width: 150px;
  height: 150px;
  object-fit: cover;
  border: 1px solid ${color.gray200};
`;

export const QRButtons = styled.div`
  display: flex;
  margin-top: 10px;
  gap: 8px;
`;

export const QRButton = styled.button`
  padding: 5px 10px;
  border: none;
  background: ${color.gray200};
  cursor: pointer;
  border-radius: 4px;
  font-size: 0.8rem;
`;
