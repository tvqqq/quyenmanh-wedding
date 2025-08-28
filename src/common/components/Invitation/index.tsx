import * as CS from 'src/common/components/Styles';
import * as S from './Styles';
import { useEffect, useState } from 'react';
import { useMusic } from '../MusicPlayer/Context';
import { lifetimeLyrics } from '../MusicPlayer/lifetimeLyrics';

type Props = {
  src: string;
  width?: number;
  height?: number;
  loop?: boolean;
  autoplay?: boolean;
};

function DotLottieInline({
  src,
  width = 300,
  height = 300,
  loop = true,
  autoplay = true,
}: Props) {
  useEffect(() => {
    import('@dotlottie/player-component');
  }, []);

  return (
    <dotlottie-player
      src={src}
      loop={loop}
      autoplay={autoplay}
      mode="normal"
      style={{ width, height, display: 'block', margin: '0 auto' }}
    />
  );
}
function Invitation() {
  const { playing, audioRef } = useMusic();
  const [line, setLine] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleTime = () => {
      const current = audio.currentTime;
      const index = lifetimeLyrics.findIndex(
        (l, i) =>
          current >= l.time &&
          (i === lifetimeLyrics.length - 1 ||
            current < lifetimeLyrics[i + 1].time),
      );
      if (index !== -1) setLine(index);
    };
    audio.addEventListener('timeupdate', handleTime);
    return () => audio.removeEventListener('timeupdate', handleTime);
  }, [audioRef]);

  useEffect(() => {
    if (!playing) setLine(0);
  }, [playing]);

  const poem = (
    <>
      Nắm tay đi trọn đường dài, <br />
      Thương nhau giữ mãi tương lai vẹn tròn. <br />
      Ngày vui rộn rã tiếng cười, <br />
      Hai tim hòa nhịp muôn đời bên nhau. <br />
    </>
  );

  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />
      {/* <CS.CommonTitle>이제 서로, 평생 함께</CS.CommonTitle> */}
      <CS.CommonTitle></CS.CommonTitle>
      <CS.CommonBody>
        <S.InvitationBody>
          {playing ? (
            <S.LyricsWrapper>
              <S.LyricsList line={line}>
                {lifetimeLyrics.map((l, i) => (
                  <S.LyricLine key={i} active={i === line}>
                    {l.text}
                  </S.LyricLine>
                ))}
              </S.LyricsList>
            </S.LyricsWrapper>
          ) : (
            poem
          )}
        </S.InvitationBody>
        <CS.CommonTable>
          <tbody>
            <tr>
              <td></td>
              <S.InvitationImageTd backgroundImage="/images/brush_trans_groom_light.png">
                🤵 Chú rể
                <S.InvitationName>Tất Vĩ Quyền</S.InvitationName>
              </S.InvitationImageTd>
            </tr>
            {/* Lottie: dùng component client-only */}
            <tr>
              <td colSpan={2}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginTop: '-20px',
                  }}
                >
                  <DotLottieInline
                    src="/fonts/ring.lottie"
                    width={200}
                    height={200}
                  />
                </div>
              </td>
            </tr>
            <tr>
              <td></td>
              <S.InvitationImageTd backgroundImage="/images/brush_trans_bride_light.png">
                👰‍♀️ Cô dâu
                <S.InvitationName>Dương Thị Mạnh</S.InvitationName>
              </S.InvitationImageTd>
            </tr>
          </tbody>
        </CS.CommonTable>
      </CS.CommonBody>
      <CS.MainImg
        src="/images/studios/DSC08677.jpg"
        alt="Love, love, love <3"
      />
    </CS.CommonContainer>
  );
}

export default Invitation;
