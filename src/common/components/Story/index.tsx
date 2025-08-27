import * as CS from 'src/common/components/Styles';
import * as S from './Styles';

function Story() {
  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />
      <S.Wrapper>
        <S.Title>CHUYỆN CHÚNG MÌNH</S.Title>
        <S.Heart>
          <S.CenterText>
            <S.Paragraph>
              Chúng mình quen nhau khi cùng làm việc ở công ty. Thỉnh thoảng cãi
              nhau nhưng vẫn rất yêu thương nhau. Nếu một hôm không nhìn thấy
              nhau, hỏi có nhớ không thì luôn bảo là không 🤣
            </S.Paragraph>
            <S.Paragraph>
              Vậy nên, chúng tớ muốn viết lại câu chuyện của mình bằng những bức
              ảnh và dòng chữ, không chỉ lưu lại kỷ niệm, mà còn gửi đến những
              người thân yêu một lời chúc phúc thật ý nghĩa. Hi vọng khi bạn đọc
              đến tận đây thì sẽ hiểu! Cảm ơn bạn đã dành tình cảm cho Vợ Chồng
              mình!!! Yêu bạn ❤️
            </S.Paragraph>
          </S.CenterText>
          <S.Photo src="/images/studios/DSC08668.jpg" alt="Story 1" />
          <S.Photo src="/images/studios/DSC08740.jpg" alt="Story 2" />
          <S.Photo src="/images/studios/DSC08786.jpg" alt="Story 3" />
          <S.Photo src="/images/studios/DSC08898.jpg" alt="Story 4" />
          <S.Photo src="/images/studios/DSC08975.jpg" alt="Story 5" />
          <S.Photo src="/images/studios/DSC09081.jpg" alt="Story 6" />
          <S.Photo src="/images/studios/DSC09305.jpg" alt="Story 7" />
          <S.Photo src="/images/studios/DSC09523.jpg" alt="Story 8" />
        </S.Heart>
      </S.Wrapper>
      <CS.CommonMargin margin="40px" />
    </CS.CommonContainer>
  );
}

export default Story;
