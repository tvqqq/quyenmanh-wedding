import * as CS from 'src/common/components/Styles';
import * as S from './Styles';

function Invitation() {
  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />
      {/* <CS.CommonTitle>이제 서로, 평생 함께</CS.CommonTitle> */}
      <CS.CommonTitle>Có người nói</CS.CommonTitle>
      <CS.CommonBody>
        <S.InvitationBody>
          Tàu điện ngầm 5 phút 1 chuyến...
          <br />
          Xe bus 15 phút 1 chuyến...
          <br />
          Sinh nhật mỗi năm 1 lần...
          <br />
          Còn TÌNH YÊU thật sự...
          <br />
          ....có lẽ đời người chỉ có 1 lần...
          <br />
          <br></br>
          Gặp nhau..
          <br />
          ....và yêu nhau
          <br />
          là do Duyên Số
          <br />
          nhưng...
          <br />
          có cầm tay nhau...
          <br />
          ....đi đến cuối con đường hay không
          <br />
          đó lại là Định Mệnh
          <br />
        </S.InvitationBody>
        <CS.CommonTable>
          <tbody>
            <tr>
              <td></td>
              <S.InvitationImageTd
                backgroundImage="/images/brush_trans_groom_light.png"
                style={{ padding: '0px 0px 0px 5px' }}
              >
                Chú rể&nbsp;&nbsp;&nbsp;<b>Tất Vĩ Quyền</b>
              </S.InvitationImageTd>
            </tr>
            <tr>
              <td></td>
              <S.InvitationImageTd
                backgroundImage="/images/brush_trans_bride_light.png"
                style={{ padding: '0px 0px 0px 5px' }}
              >
                Cô dâu&nbsp;&nbsp;&nbsp;
                <span style={{ fontSize: '15px' }}>
                  <b>Dương Thị Mạnh</b>
                </span>
              </S.InvitationImageTd>
            </tr>
          </tbody>
        </CS.CommonTable>
      </CS.CommonBody>
      <CS.MainImg src="/images/studio/SYD_0487.jpg" alt="Love, love, love" />
    </CS.CommonContainer>
  );
}

export default Invitation;
