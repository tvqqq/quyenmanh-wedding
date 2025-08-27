import * as CS from 'src/common/components/Styles';
import * as S from './Styles';

function Invitation() {
  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />
      {/* <CS.CommonTitle>이제 서로, 평생 함께</CS.CommonTitle> */}
      <CS.CommonTitle></CS.CommonTitle>
      <CS.CommonBody>
        <S.InvitationBody className="${dancingScript.className}">
          Nắm tay đi trọn đường dài, <br />
          Thương nhau giữ mãi tương lai vẹn tròn. <br />
          Ngày vui rộn rã tiếng cười, <br />
          Hai tim hòa nhịp muôn đời bên nhau. <br />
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
