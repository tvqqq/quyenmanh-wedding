import * as CS from 'src/common/components/Styles';
import * as S from './Styles';
import ReactAudioPlayer from 'react-audio-player';

function MainCard() {
  return (
    <CS.CommonContainer>
      <S.CardWrapper>
        <S.BackgroundText>
          <span>Happy Wedding</span>
          <span>Happy Wedding</span>
          <span>Happy Wedding</span>
        </S.BackgroundText>
        <S.Frame>
          <S.VideoWrapper>
            <CS.MainImg src="/images/first.png" alt="Love, love, love" />
            <S.PlayButton
              href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Play video"
            >
              <S.PlayIcon viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </S.PlayIcon>
            </S.PlayButton>
          </S.VideoWrapper>
        </S.Frame>
      </S.CardWrapper>
      <CS.CommonMargin margin="40px" />
      {/* <ReactAudioPlayer src="/lifetime.mp3" autoPlay controls /> */}
    </CS.CommonContainer>
  );
}

export default MainCard;
