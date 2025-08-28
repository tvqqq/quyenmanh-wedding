import { useRouter } from 'next/router';

import {
  Account,
  CalendarCard,
  Contact,
  FloatingShare,
  FlowerCard,
  Footer,
  Gallery,
  Video,
  GuestBook,
  Invitation,
  MainCard,
  MapCard,
  VenueCard,
  MusicPlayer,
  GiftBox,
} from 'src/common/components';

function strToBool(str: any): boolean {
  return /^true$/i.test(str);
}

function Home() {
  const router = useRouter();
  const showAccount = strToBool(router.query['showAccount']);

  return (
    <div style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <MainCard />
      <Invitation />
      <Gallery />
      <Video />
      <CalendarCard />
      <VenueCard />
      <Contact />
      <GiftBox />
      {/* <MapCard /> */}
      {/* {showAccount && <Account />} */}
      {/* <FlowerCard /> */}
      {/* <GuestBook /> */}
      <Footer />
      <MusicPlayer />
      {/* <FloatingShare showAccount={showAccount} /> */}
    </div>
  );
}

export default Home;
