import styled from 'styled-components';
import { color } from 'src/common/utils/styles';

export const Wrapper = styled.section`
  position: relative;
  padding: 40px 0;
  text-align: center;
  background-color: ${color.barunsonFlowerColor};
  overflow: hidden;

  &::before,
  &::after {
    content: '';
    position: absolute;
    left: 0;
    width: 100%;
    height: 80px;
    background: ${color.white};
  }

  &::before {
    top: 0;
    transform: translateY(-100%);
    border-bottom-left-radius: 50% 100%;
    border-bottom-right-radius: 50% 100%;
  }

  &::after {
    bottom: 0;
    transform: translateY(100%);
    border-top-left-radius: 50% 100%;
    border-top-right-radius: 50% 100%;
  }
`;

export const Title = styled.h2`
  margin-bottom: 20px;
`;

export const Heart = styled.div`
  position: relative;
  width: 320px;
  height: 300px;
  margin: 0 auto;

  @media (min-width: 768px) {
    width: 520px;
    height: 480px;
  }
`;

export const CenterText = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 60%;
  transform: translate(-50%, -50%);
  z-index: 2;
  font-size: 0.8rem;
  line-height: 1.4rem;
  background: rgba(255, 255, 255, 0.8);
  padding: 10px;
  border-radius: 10px;
`;

export const Paragraph = styled.p`
  margin-bottom: 10px;
`;

export const Photo = styled.img`
  position: absolute;
  width: 35%;
  border-radius: 10px;
  object-fit: cover;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  &:nth-of-type(1) {
    top: 0;
    left: 20%;
    transform: rotate(-10deg);
  }

  &:nth-of-type(2) {
    top: 0;
    right: 20%;
    transform: rotate(10deg);
  }

  &:nth-of-type(3) {
    top: 20%;
    left: 0;
  }

  &:nth-of-type(4) {
    top: 20%;
    right: 0;
  }

  &:nth-of-type(5) {
    top: 50%;
    left: 5%;
    transform: rotate(-5deg);
  }

  &:nth-of-type(6) {
    top: 50%;
    right: 5%;
    transform: rotate(5deg);
  }

  &:nth-of-type(7) {
    top: 75%;
    left: 25%;
  }

  &:nth-of-type(8) {
    top: 75%;
    right: 25%;
  }

  @media (min-width: 768px) {
    width: 30%;
  }
`;

