import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
  }
`;

export const TextSection = styled.div`
  flex: 1;
  padding: 10px;
`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

export const Paragraph = styled.p`
  font-size: 0.8rem;
  line-height: 1.4rem;
`;

export const ImageSection = styled.div`
  flex: 1;
  column-count: 2;
  column-gap: 10px;
  padding: 10px;

  @media (min-width: 768px) {
    column-count: 3;
  }
`;

export const Photo = styled.img`
  width: 100%;
  margin-bottom: 10px;
  border-radius: 10px;
  object-fit: cover;
  break-inside: avoid;

  &:nth-child(1) {
    height: 140px;
  }
  &:nth-child(2) {
    height: 180px;
  }
  &:nth-child(3) {
    height: 160px;
  }
  &:nth-child(4) {
    height: 200px;
  }
  &:nth-child(5) {
    height: 170px;
  }
  &:nth-child(6) {
    height: 150px;
  }
  &:nth-child(7) {
    height: 190px;
  }
  &:nth-child(8) {
    height: 160px;
  }
`;
