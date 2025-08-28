import MusicNoteIcon from '@mui/icons-material/MusicNote';
import PauseIcon from '@mui/icons-material/Pause';

import CircleIcon from '../CircleIcon';
import { color } from 'src/common/utils/styles';
import * as S from './Styles';
import { useMusic } from './Context';

function MusicPlayer() {
  const { playing, togglePlay } = useMusic();

  return (
    <S.Container onClick={togglePlay} playing={playing}>
      <CircleIcon
        Icon={playing ? PauseIcon : MusicNoteIcon}
        circleSize="40px"
        topOffset="8px"
        leftOffset="8px"
        fontSize="medium"
        color={color.brideColor}
      />
    </S.Container>
  );
}

export default MusicPlayer;
