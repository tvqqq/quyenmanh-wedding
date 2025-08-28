import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import MovieFilterIcon from '@mui/icons-material/MovieFilter';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

import * as CS from 'src/common/components/Styles';
import * as S from './Styles';

const OUR_STORY_URL = 'https://www.youtube.com/watch?v=example1';
const WEDDING_FILM_URL = 'https://www.youtube.com/watch?v=example2';
const TOOLTIP = 'Video sẽ được công chiếu sau...';

function Video() {
  const openVideo = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />
      <CS.CommonBody>
        <S.ButtonWrapper>
          <Tooltip title={TOOLTIP}>
            <span>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AutoStoriesIcon />}
                disabled
                onClick={() => openVideo(OUR_STORY_URL)}
              >
                Our Story
              </Button>
            </span>
          </Tooltip>
          <Tooltip title={TOOLTIP}>
            <span>
              <Button
                variant="outlined"
                color="secondary"
                startIcon={<MovieFilterIcon />}
                disabled
                onClick={() => openVideo(WEDDING_FILM_URL)}
              >
                Wedding Film
              </Button>
            </span>
          </Tooltip>
        </S.ButtonWrapper>
      </CS.CommonBody>
      <CS.CommonMargin margin="30px" />
    </CS.CommonContainer>
  );
}

export default Video;
