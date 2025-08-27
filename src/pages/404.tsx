import Link from 'next/link';

import * as CS from 'src/common/components/Styles';

function Custom404() {
  return (
    <CS.CommonContainer>
      <CS.CommonMargin margin="40px" />
      <CS.CommonTitle>Ơ kìa! Bạn đi đâu thế!</CS.CommonTitle>
      <CS.CommonBody>
        <Link href="/">
          <CS.MainImg
            src="/images/studios/DSC07981.jpg"
            alt="Page Not Found"
            style={{ cursor: 'pointer' }}
          />
        </Link>
        <CS.CommonSubTitleLong>
          Nhấp vào ảnh để quay lại ~ ❤
        </CS.CommonSubTitleLong>
      </CS.CommonBody>
    </CS.CommonContainer>
  );
}

export default Custom404;
