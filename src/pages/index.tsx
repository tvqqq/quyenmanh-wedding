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
  MusicProvider,
} from 'src/common/components';

function strToBool(str: any): boolean {
  return /^true$/i.test(str);
}

function Home() {
  const router = useRouter();
  const showAccount = strToBool(router.query['showAccount']);

  return (
    <MusicProvider>
      <div style={{ fontFamily: "'Montserrat', sans-serif" }}>
        <MainCard />
        <Invitation />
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
    </MusicProvider>
  );
}

export default Home;
