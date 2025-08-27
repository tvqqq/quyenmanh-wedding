import { useMemo } from 'react';
import * as CS from 'src/common/components/Styles';
import * as S from './Styles';

function VenueCard() {
  // ==== Nội dung có thể chỉnh sửa ====
  const name = 'The Adora Center';
  const address = '431 Hoàng Văn Thụ, P.4 , Q.Tân Bình, TP.HCM';

  // URL Google Maps (search + embed)
  const { gmSearchUrl, gmEmbedUrl } = useMemo(() => {
    const q = encodeURIComponent(`${name} ${address}`);
    return {
      gmSearchUrl: `https://www.google.com/maps/search/?api=1&query=${q}`,
      gmEmbedUrl: `https://www.google.com/maps?q=${q}&output=embed`,
    };
  }, [name, address]);

  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />

      <CS.CommonBody>
        <S.ArchCard>
          <S.ScriptTitle>Location</S.ScriptTitle>

          <S.Row>
            <div></div>
            <div>
              <S.VenueName>{name}</S.VenueName>
              <S.Address>{address}</S.Address>

              <S.Cta
                href="https://maps.app.goo.gl/hddCYeML8Y89einb8"
                target="_blank"
                rel="noopener noreferrer"
              >
                Xem chỉ đường
              </S.Cta>
            </div>
          </S.Row>

          <S.MapWrap aria-label="Bản đồ Google">
            <iframe
              title="Google Map"
              src={gmEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </S.MapWrap>
        </S.ArchCard>

        <CS.CommonMargin margin="30px" />
      </CS.CommonBody>
    </CS.CommonContainer>
  );
}

export default VenueCard;
