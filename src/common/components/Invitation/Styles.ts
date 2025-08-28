import styled from 'styled-components';

export const InvitationBody = styled.div`
  margin: 1rem;
  color: #777;
  font-size: 1.4rem;
  text-align: center;
  line-height: 2.2rem;
  font-family: 'Dancing Script', cursive;
`;

export const LyricsWrapper = styled.div`
  height: 2.2rem;
  overflow: hidden;
`;

export const LyricsList = styled.div<{ line: number }>`
  display: flex;
  flex-direction: column;
  transform: translateY(${({ line }) => `-${line * 100}%`});
  transition: transform 0.4s ease;
`;

export const LyricLine = styled.div<{ active: boolean }>`
  line-height: 2.2rem;
  color: ${({ active }) => (active ? '#555' : '#bbb')};
  transition: color 0.3s ease;
`;

export const InvitationImageTd = styled.td.attrs(
  (props: { backgroundImage: string }) => props,
)`
  // text-align: end; //
  background-image: url(${(props) => props.backgroundImage});
  background-repeat: no-repeat;
  background-position: -30% 70%;
  background-size: 120%;
  font-size: 0.75em;
`;

export const InvitationName = styled.h4`
  font-family: 'HolidayMaria', cursive;
  font-size: clamp(70px, 8vw, 90px);
  margin: 0px 0 -5px 0;
  font-weight: normal;
  line-height: 0.9em;
  padding-left: 10px;
`;
