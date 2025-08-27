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
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 10px;

  @media (min-width: 768px) {
    justify-content: flex-start;
  }
`;

export const Photo = styled.img`
  width: 45%;
  margin: 2%;
  border-radius: 10px;
`;
