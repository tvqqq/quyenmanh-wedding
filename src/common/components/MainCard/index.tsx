import * as CS from 'src/common/components/Styles';
import ReactAudioPlayer from 'react-audio-player';

function MainCard() {
  return (
    <CS.CommonContainer>
      <CS.MainImg src="/images/first.png" alt="Love, love, love" />
      <CS.CommonMargin margin="40px" />
      {/* <ReactAudioPlayer src="/lifetime.mp3" autoPlay controls /> */}
    </CS.CommonContainer>
  );
}

export default MainCard;
