import { useRouter } from 'next/router';

import {
  Account,
  CalendarCard,
  Contact,
  FloatingShare,
  FlowerCard,
  Footer,
  Gallery,
  GuestBook,
  Invitation,
  MainCard,
  MapCard,
  VenueCard,
  MusicPlayer,
  HappyWedding,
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
      <HappyWedding />
      <Contact />
      <Gallery />
      <CalendarCard />
      <VenueCard />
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
