import { useState } from 'react';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';

import * as CS from 'src/common/components/Styles';
import * as S from './Styles';
import copyToClipboard from 'src/common/utils';

function GiftBox() {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen(!open);

  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />
      <CS.CommonBody>
        <S.Section>
          <S.Title>Hộp mừng cưới</S.Title>
          <S.SubTitle>Cảm ơn tất cả các tình cảm của mọi người đã dành cho Trinh và Khanh.</S.SubTitle>
          <S.IconButton onClick={toggle} aria-label="Hộp mừng cưới">
            <CardGiftcardIcon fontSize="large" />
          </S.IconButton>
        </S.Section>
        {open && (
          <S.ModalBackdrop onClick={toggle}>
            <S.ModalContent onClick={(e) => e.stopPropagation()}>
              <S.Close onClick={toggle}>&times;</S.Close>
              <S.ModalTitle>Hộp mừng cưới</S.ModalTitle>
              <S.ModalText>
                Vợ chồng xin cảm ơn tất cả tình cảm của mọi người ạ ♥
              </S.ModalText>
              <S.QRGrid>
                <S.QRCard>
                  <S.QRTitle>Mừng cưới đến chú rể</S.QRTitle>
                  <S.QRImage
                    src="https://via.placeholder.com/150?text=Groom+QR"
                    alt="QR Groom"
                  />
                  <S.QRButtons>
                    <S.QRButton
                      as="a"
                      href="https://via.placeholder.com/150?text=Groom+QR"
                      download
                    >
                      Tải ảnh QR
                    </S.QRButton>
                    <S.QRButton
                      onClick={() => copyToClipboard('0000000000')}
                    >
                      Copy STK
                    </S.QRButton>
                  </S.QRButtons>
                </S.QRCard>
                <S.QRCard>
                  <S.QRTitle>Mừng cưới đến cô dâu</S.QRTitle>
                  <S.QRImage
                    src="https://via.placeholder.com/150?text=Bride+QR"
                    alt="QR Bride"
                  />
                  <S.QRButtons>
                    <S.QRButton
                      as="a"
                      href="https://via.placeholder.com/150?text=Bride+QR"
                      download
                    >
                      Tải ảnh QR
                    </S.QRButton>
                    <S.QRButton
                      onClick={() => copyToClipboard('1111111111')}
                    >
                      Copy STK
                    </S.QRButton>
                  </S.QRButtons>
                </S.QRCard>
              </S.QRGrid>
            </S.ModalContent>
          </S.ModalBackdrop>
        )}
      </CS.CommonBody>
      <CS.CommonMargin margin="30px" />
    </CS.CommonContainer>
  );
}

export default GiftBox;

