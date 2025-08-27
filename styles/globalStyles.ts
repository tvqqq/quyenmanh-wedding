import { createGlobalStyle } from 'styled-components';
import { color } from 'src/common/utils/styles';

export const GlobalStyle = createGlobalStyle`
  body{
    margin: 0;
    font-family: "Montserrat", sans-serif;
  }
  a {
    color: ${color.wine};
    text-decoration: none;

    :hover {
      text-decoration: wavy underline;
    }
  }
  @font-face {
    font-family: 'HolidayMaria';
    src: url('/fonts/MJ-HolidayMaria-Regular-1.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
`;
