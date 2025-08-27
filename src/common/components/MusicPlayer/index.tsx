import { useRef, useState, useEffect } from 'react';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import PauseIcon from '@mui/icons-material/Pause';

import CircleIcon from '../CircleIcon';
import { color } from 'src/common/utils/styles';
import * as S from './Styles';

function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.play();
    }
    setPlaying(!playing);
  };

  useEffect(() => {
    const audio = audioRef.current;
    const handleEnded = () => setPlaying(false);
    audio?.addEventListener('ended', handleEnded);
    return () => {
      audio?.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} src="/lifetime.mp3" loop />
      <S.Container onClick={togglePlay} playing={playing}>
        <CircleIcon
          Icon={playing ? PauseIcon : MusicNoteIcon}
          circleSize="40px"
          topOffset="7px"
          leftOffset="7px"
          fontSize="medium"
          color={color.brideColor}
        />
      </S.Container>
    </>
  );
}

export default MusicPlayer;
