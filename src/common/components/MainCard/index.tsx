import * as CS from 'src/common/components/Styles';
import * as S from './Styles';
import ReactAudioPlayer from 'react-audio-player';

function MainCard() {
  return (
    <CS.CommonContainer>
      <S.CardWrapper>
        <S.TopRings viewBox="0 0 60 40">
          <circle cx="20" cy="20" r="15" />
          <circle cx="40" cy="20" r="15" />
        </S.TopRings>
        <S.Curve viewBox="0 0 100 200" preserveAspectRatio="none">
          <path d="M100 0 C60 40 60 80 100 120 C60 160 20 180 0 200" />
        </S.Curve>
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
        <S.GuestHeading>Дорогие гости</S.GuestHeading>
        <S.GuestText>
          Мы приглашаем вас разделить с нами радостный день, в который мы
          станем семьёй!
        </S.GuestText>
      </S.CardWrapper>
      <CS.CommonMargin margin="40px" />
      {/* <ReactAudioPlayer src="/lifetime.mp3" autoPlay controls /> */}
    </CS.CommonContainer>
  );
}

export default MainCard;
