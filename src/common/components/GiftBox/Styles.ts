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
  0% {
    transform: scale(0.7);
    opacity: 0;
  }
  60% {
    transform: scale(1.05);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const closeGift = keyframes`
  from {
    transform: scale(1);
    opacity: 1;
  }
  to {
    transform: scale(0.7);
    opacity: 0;
  }
`;

export const Section = styled.div`
  text-align: center;
`;

export const Title = styled.h2`
  margin-bottom: 10px;
`;

export const SubTitle = styled.p`
  font-size: 1rem;
  // margin-bottom: 20px;
`;

export const IconButton = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;
  animation: ${pulse} 2s infinite;
  padding: 0;

  img {
    width: 120px;
    height: 120px;
    display: block;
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
  padding: 110px 20px 40px;
  border-radius: 24px;
  width: 90%;
  max-width: 420px;
  position: relative;
  text-align: center;
  transform-origin: center;
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.25);
  color: ${color.white};

  &.open {
    animation: ${openGift} 0.4s forwards;
  }

  &.closing {
    animation: ${closeGift} 0.3s forwards;
  }

  @media (max-width: 390px) {
    padding: 90px 16px 32px;
  }
`;

export const CornerRibbon = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 200px;
  height: 140px;
  overflow: hidden;
  pointer-events: none;

  span {
    position: absolute;
    top: 38px;
    right: -71px;
    width: 300px;
    background: linear-gradient(${color.brideColorLight}, ${color.brideColor});
    transform: rotate(35deg);
    box-shadow: 0 3px 5px rgba(0, 0, 0, 0.3);
    color: ${color.white};
    text-align: center;
    font-size: 1.2rem;
    font-weight: bold;
    padding: 9px 0;
  }
`;

export const Close = styled.span`
  position: absolute;
  bottom: -50px;
  left: 50%;
  transform: translateX(-50%);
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

export const ModalGift = styled.img.attrs({
  loading: 'lazy',
  onError: (e: any) => {
    e.currentTarget.src = '/images/placeholder.svg';
  },
})`
  width: 240px;
  height: 240px;
  object-fit: contain;
  position: absolute;
  top: -112px;
  left: 27%;
  transform: translateX(-50%);

  @media (max-width: 390px) {
    width: 200px;
    height: 200px;
    top: -90px;
  }
`;

export const ModalText = styled.p`
  font-size: 0.9rem;
  color: ${color.white};
`;

export const QRGrid = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;

  @media (max-width: 390px) {
    gap: 10px;
  }
`;

export const QRCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: ${color.white};
  padding: 10px;
  border-radius: 8px;
`;

export const QRTitle = styled.h4`
  margin-bottom: 10px;
  color: ${color.gray700};
`;

export const QRImage = styled.img.attrs({
  loading: 'lazy',
  onError: (e: any) => {
    e.currentTarget.src = '/images/placeholder.svg';
  },
})`
  width: 150px;
  height: 150px;
  object-fit: cover;
  border: 1px solid ${color.gray200};

  @media (max-width: 390px) {
    width: 120px;
    height: 120px;
  }
`;

export const QRButtons = styled.div`
  display: flex;
  margin-top: 10px;
  gap: 8px;
`;

export const QRButton = styled.button`
  padding: 5px 10px;
  border: 1px solid ${color.gray300};
  background: ${color.white};
  cursor: pointer;
  border-radius: 4px;
  font-size: 0.7rem;
  color: ${color.gray700};
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;

  &:hover {
    background: ${color.gray100};
    color: ${color.gray800};
    transform: translateY(-2px);
  }
`;
