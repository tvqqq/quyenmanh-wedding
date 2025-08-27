import ReactImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';

import * as CS from 'src/common/components/Styles';

function Gallery() {
  const images = [
    // {
    //   original: '/images/studios/DSC08594.jpg',
    //   thumbnail: '/images/studios/DSC08594.jpg',
    // },
    // {
    //   original: '/images/studios/DSC08606.jpg',
    //   thumbnail: '/images/studios/DSC08606.jpg',
    // },
    {
      original: '/images/studios/DSC08668.jpg',
      thumbnail: '/images/studios/DSC08668.jpg',
    },
    // {
    //   original: '/images/studios/DSC08677.jpg',
    //   thumbnail: '/images/studios/DSC08677.jpg',
    // },
    {
      original: '/images/studios/DSC08740.jpg',
      thumbnail: '/images/studios/DSC08740.jpg',
    },
    {
      original: '/images/studios/DSC08786.jpg',
      thumbnail: '/images/studios/DSC08786.jpg',
    },
    {
      original: '/images/studios/DSC08898.jpg',
      thumbnail: '/images/studios/DSC08898.jpg',
    },
    {
      original: '/images/studios/DSC08975.jpg',
      thumbnail: '/images/studios/DSC08975.jpg',
    },
    // {
    //   original: '/images/studios/DSC09001.jpg',
    //   thumbnail: '/images/studios/DSC09001.jpg',
    // },
    {
      original: '/images/studios/DSC09023.jpg',
      thumbnail: '/images/studios/DSC09023.jpg',
    },
    {
      original: '/images/studios/DSC09075.jpg',
      thumbnail: '/images/studios/DSC09075.jpg',
    },
    {
      original: '/images/studios/DSC09081.jpg',
      thumbnail: '/images/studios/DSC09081.jpg',
    },
    {
      original: '/images/studios/DSC09205.jpg',
      thumbnail: '/images/studios/DSC09205.jpg',
    },
    {
      original: '/images/studios/DSC09267.jpg',
      thumbnail: '/images/studios/DSC09267.jpg',
    },
    {
      original: '/images/studios/DSC09305.jpg',
      thumbnail: '/images/studios/DSC09305.jpg',
    },
    {
      original: '/images/studios/DSC09311.jpg',
      thumbnail: '/images/studios/DSC09311.jpg',
    },
    {
      original: '/images/studios/DSC09423.jpg',
      thumbnail: '/images/studios/DSC09423.jpg',
    },
    {
      original: '/images/studios/DSC09441.jpg',
      thumbnail: '/images/studios/DSC09441.jpg',
    },
    {
      original: '/images/studios/DSC09444.jpg',
      thumbnail: '/images/studios/DSC09444.jpg',
    },
    {
      original: '/images/studios/DSC09523.jpg',
      thumbnail: '/images/studios/DSC09523.jpg',
    },
    {
      original: '/images/studios/DSC09558.jpg',
      thumbnail: '/images/studios/DSC09558.jpg',
    },
    {
      original: '/images/studios/DSC09582.jpg',
      thumbnail: '/images/studios/DSC09582.jpg',
    },
    {
      original: '/images/studios/DSC09643.jpg',
      thumbnail: '/images/studios/DSC09643.jpg',
    },
    {
      original: '/images/studios/DSC07931.jpg',
      thumbnail: '/images/studios/DSC07931.jpg',
    },
    {
      original: '/images/studios/DSC07970.jpg',
      thumbnail: '/images/studios/DSC07970.jpg',
    },
    // {
    //   original: '/images/studios/DSC07981.jpg',
    //   thumbnail: '/images/studios/DSC07981.jpg',
    // },
    {
      original: '/images/studios/DSC07991.jpg',
      thumbnail: '/images/studios/DSC07991.jpg',
    },
    {
      original: '/images/studios/DSC08012.jpg',
      thumbnail: '/images/studios/DSC08012.jpg',
    },
    {
      original: '/images/studios/DSC08092.jpg',
      thumbnail: '/images/studios/DSC08092.jpg',
    },
    {
      original: '/images/studios/DSC08139.jpg',
      thumbnail: '/images/studios/DSC08139.jpg',
    },
    {
      original: '/images/studios/DSC08171.jpg',
      thumbnail: '/images/studios/DSC08171.jpg',
    },
    {
      original: '/images/studios/DSC08193.jpg',
      thumbnail: '/images/studios/DSC08193.jpg',
    },
    {
      original: '/images/studios/DSC08202.jpg',
      thumbnail: '/images/studios/DSC08202.jpg',
    },
    {
      original: '/images/studios/DSC08275.jpg',
      thumbnail: '/images/studios/DSC08275.jpg',
    },
    {
      original: '/images/studios/DSC08351.jpg',
      thumbnail: '/images/studios/DSC08351.jpg',
    },
    {
      original: '/images/studios/DSC08383.jpg',
      thumbnail: '/images/studios/DSC08383.jpg',
    },
    {
      original: '/images/studios/DSC08429.jpg',
      thumbnail: '/images/studios/DSC08429.jpg',
    },
    {
      original: '/images/studios/DSC08454.jpg',
      thumbnail: '/images/studios/DSC08454.jpg',
    },
    {
      original: '/images/studios/DSC08572.jpg',
      thumbnail: '/images/studios/DSC08572.jpg',
    },
    {
      original: '/images/studios/DSC08586.jpg',
      thumbnail: '/images/studios/DSC08586.jpg',
    },
  ];

  return (
    <CS.CommonContainer>
      <CS.HorizontalBar />
      <CS.CommonMargin margin="40px" />
      <CS.CommonTitle>Gallery</CS.CommonTitle>
      <CS.CommonBody>
        <ReactImageGallery
          items={images}
          lazyLoad={true}
          thumbnailPosition="right"
          showIndex={true}
          autoPlay={true}
          slideInterval={4000}
        />
      </CS.CommonBody>
      <CS.CommonMargin margin="50px" />
    </CS.CommonContainer>
  );
}

export default Gallery;
