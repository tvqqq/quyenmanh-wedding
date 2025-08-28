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
  background: ${color.brideColor};
  cursor: pointer;
  animation: ${pulse} 2s infinite;
  width: 80px;
  height: 80px;
  border-radius: 10px;
  position: relative;

  &::before,
  &::after {
    content: '';
    position: absolute;
    background: ${color.white};
  }

  /* vertical ribbon */
  &::before {
    width: 16px;
    height: 100%;
    left: 50%;
    top: 0;
    transform: translateX(-50%);
  }

  /* horizontal ribbon */
  &::after {
    height: 16px;
    width: 100%;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
  }

  span {
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 20px;
    background: ${color.brideColorLight};
    border-radius: 4px 4px 0 0;

    &::before,
    &::after {
      content: '';
      position: absolute;
      width: 10px;
      height: 10px;
      background: ${color.brideColorLight};
      border-radius: 50%;
      top: -5px;
    }

    &::before {
      left: -5px;
    }

    &::after {
      right: -5px;
    }
  }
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
  background: linear-gradient(${color.brideColorLight}, ${color.brideColor});
  padding: 40px 20px 40px;
  border-radius: 12px;
  width: 90%;
  max-width: 420px;
  position: relative;
  text-align: center;
  transform-origin: top;
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.25);
  color: ${color.white};

  &.open {
    animation: ${openGift} 0.3s forwards;
  }

  &.closing {
    animation: ${closeGift} 0.3s forwards;
  }
`;

export const CornerRibbon = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 100px;
  height: 100px;
  overflow: hidden;
  pointer-events: none;

  span {
    position: absolute;
    top: 15px;
    right: -40px;
    width: 160px;
    background: linear-gradient(${color.brideColorLight}, ${color.brideColor});
    transform: rotate(45deg);
    box-shadow: 0 3px 5px rgba(0, 0, 0, 0.3);
    color: ${color.white};
    text-align: center;
    font-size: 0.9rem;
    font-weight: bold;
    padding: 5px 0;
  }
`;

export const Close = styled.span`
  position: absolute;
  top: -30px;
  right: -30px;
  font-size: 24px;
  cursor: pointer;
  color: ${color.gray600};
  background: ${color.gray200};
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

export const ModalBox = styled.div`
  position: relative;
`;

export const ModalGift = styled.img`
  width: 120px;
  height: 120px;
  object-fit: contain;
  margin: 0 auto 10px;
`;

export const ModalText = styled.p`
  font-size: 0.9rem;
  color: ${color.white};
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
  background: ${color.white};
  padding: 10px;
  border-radius: 8px;
`;

export const QRTitle = styled.h4`
  margin-bottom: 10px;
  color: ${color.gray700};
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
  background: linear-gradient(#f9e16d, #f6b93b);
  cursor: pointer;
  border-radius: 4px;
  font-size: 0.8rem;
  color: ${color.gray800};
`;
