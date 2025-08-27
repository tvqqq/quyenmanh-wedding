import styled from 'styled-components';

/** Thẻ vòm hồng như mockup */
export const ArchCard = styled.section`
  // width: min(700px, 100%);
  margin: 0 auto;
  background: radial-gradient(120% 140% at 50% -20%, #fbe2eb, #fdeef3);
  border-radius: 999px 999px 24px 24px;
  padding: 56px 24px 24px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
`;

/** Tiêu đề chữ script */
export const ScriptTitle = styled.h2`
  font-weight: 700;
  font-size: 1.7rem;

  text-align: center;
  color: #3b2b2b;
  margin: 0 0 18px;
`;

export const Row = styled.div`
  // display: grid;
  text-align: center;
  grid-template-columns: 56px 1fr;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
`;

export const Pin = styled.div`
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;

  svg {
    width: 44px;
    height: 44px;
    filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.15));
    display: block;
  }
`;

export const VenueName = styled.h3`
  font-family: 'Dancing Script', cursive;
  margin: 0 0 6px;
  font-weight: 700;
  letter-spacing: 0.05em;
  font-size: clamp(35px, 2.4vw, 22px);
  color: #1f1f1f;
`;

export const Address = styled.p`
  margin: 0 0 12px;
  color: #5b5b5b;
  font-size: 15px;
  line-height: 1.5;
`;

export const Cta = styled.a`
  display: inline-block;
  background: #fff;
  padding: 10px 16px;
  border-radius: 999px;
  font-weight: 600;
  color: #333;
  text-decoration: none;
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.12);
  transition: transform 0.08s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.16);
  }
`;

export const MapWrap = styled.div`
  margin-top: 14px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  background: #ddd;

  iframe {
    width: 100%;
    height: 330px;
    border: 0;
    display: block;
  }

  @media (max-width: 480px) {
    iframe {
      height: 280px;
    }
  }
`;
