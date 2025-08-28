import styled from 'styled-components';
import Button from '@mui/material/Button';
import { styled as MuiStyled } from '@mui/material/styles';

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
`;

const pink = '#ff7fae';
const pinkLight = '#ffb6c1';

export const PinkContainedButton = MuiStyled(Button)({
  borderRadius: 30,
  backgroundColor: pink,
  color: '#fff',
  '&:hover': {
    backgroundColor: pink,
  },
  '&.Mui-disabled': {
    backgroundColor: pinkLight,
    color: '#fff',
  },
});

export const PinkOutlinedButton = MuiStyled(Button)({
  borderRadius: 30,
  borderColor: pink,
  color: pink,
  '&:hover': {
    borderColor: pink,
    backgroundColor: 'rgba(255, 127, 174, 0.04)',
  },
  '&.Mui-disabled': {
    borderColor: pinkLight,
    color: pinkLight,
  },
});
