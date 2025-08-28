import { useState, useEffect } from 'react';

import * as CS from 'src/common/components/Styles';
import * as S from './Styles';
import copyToClipboard from 'src/common/utils';

const GIFT_PLACEHOLDER =
  'elements/giftbox.png'; /* Replace with actual gift box image path */

function GiftBox() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    import('@dotlottie/player-component');
  }, []);

  const openModal = () => {
    setConfetti(true);
    setTimeout(() => {
      setOpen(true);
      setClosing(false);
    }, 1000);
    setTimeout(() => setConfetti(false), 3000);
  };

  const closeModal = () => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 300);
  };

  const toggle = () => {
    if (open) {
      closeModal();
    } else {
      openModal();
    }
  };

  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />
      <CS.CommonBody>
        <S.Section>
          <S.Title>Hộp mừng cưới</S.Title>
          <S.SubTitle>
            Cảm ơn tất cả các tình cảm của mọi người đã dành cho Quyền & Mạnh.
          </S.SubTitle>
          <S.IconButton onClick={toggle} aria-label="Hộp mừng cưới">
            <img src={GIFT_PLACEHOLDER} alt="Gift box" />
          </S.IconButton>
          {confetti && (
            <S.ConfettiWrapper>
              <dotlottie-player
                src="elements/confetti.lottie"
                autoplay
                mode="normal"
              />
            </S.ConfettiWrapper>
          )}
        </S.Section>
        {open && (
          <S.ModalBackdrop onClick={closeModal}>
            <S.ModalBox onClick={(e) => e.stopPropagation()}>
              <S.ModalContent className={closing ? 'closing' : 'open'}>
                <S.CornerRibbon>
                  <span>Hộp mừng cưới</span>
                </S.CornerRibbon>
                <S.ModalGift src={GIFT_PLACEHOLDER} alt="Gift box" />
                <S.QRGrid>
                  <S.QRCard>
                    <S.QRTitle>
                      Mừng cưới đến
                      <br /> chú rể
                    </S.QRTitle>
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
                      <S.QRButton onClick={() => copyToClipboard('0000000000')}>
                        Copy STK
                      </S.QRButton>
                    </S.QRButtons>
                  </S.QRCard>
                  <S.QRCard>
                    <S.QRTitle>
                      Mừng cưới đến
                      <br /> cô dâu
                    </S.QRTitle>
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
                      <S.QRButton onClick={() => copyToClipboard('1111111111')}>
                        Copy STK
                      </S.QRButton>
                    </S.QRButtons>
                  </S.QRCard>
                </S.QRGrid>
                <S.ModalText>
                  Vợ chồng xin cảm ơn tất cả tình cảm của mọi người ạ ♥
                </S.ModalText>
              </S.ModalContent>
              <S.Close onClick={closeModal}>&times;</S.Close>
            </S.ModalBox>
          </S.ModalBackdrop>
        )}
      </CS.CommonBody>
      <CS.CommonMargin margin="30px" />
    </CS.CommonContainer>
  );
}

export default GiftBox;
