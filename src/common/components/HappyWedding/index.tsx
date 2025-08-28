import * as CS from 'src/common/components/Styles';
import * as S from './Styles';

function HappyWedding() {
  return (
    <CS.CommonContainer>
      <S.Section>
        <S.Background>
          <S.BgText>Happy Wedding</S.BgText>
          <S.BgText>Happy Wedding</S.BgText>
          <S.BgText>Happy Wedding</S.BgText>
        </S.Background>
        <S.Card>
          <S.Image src="/images/studios/DSC08668.jpg" alt="Happy Wedding" />
          <S.Text>
            Từ khi gặp nhau, chúng ta đã cùng nhau viết nên câu chuyện tình yêu
            tuyệt đẹp. Hôm nay là khởi đầu cho hành trình mới đầy ắp yêu thương.
          </S.Text>
        </S.Card>
      </S.Section>
    </CS.CommonContainer>
  );
}

export default HappyWedding;
