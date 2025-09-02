import type { DocumentContext, DocumentInitialProps } from 'next/document';
import Document, { Html, Head, Main, NextScript } from 'next/document';
import { Fragment } from 'react';
import Script from 'next/script';
import { ServerStyleSheet } from 'styled-components';

class MyDocument extends Document {
  static async getInitialProps(
    ctx: DocumentContext,
  ): Promise<DocumentInitialProps> {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);

      return {
        ...initialProps,
        styles: [
          <Fragment key={new Date().toString()}>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </Fragment>,
        ],
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html>
        <Head>
          <title>Quyen ❤ Manh | 19.10.25</title>
          <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
          <meta property="og:title" content="Quyen ❤ Manh | 19.10.25" />
          <meta
            property="og:description"
            content="Join us in celebrating our special day."
          />
          <meta property="og:type" content="website" />
          <meta property="og:image" content="/images/first.png" />
          {/* Optimize Google Fonts loading */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin=""
          />
          <link
            rel="preload"
            as="style"
            href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
            rel="stylesheet"
            media="print"
            onLoad={(e) => {
              (e.target as HTMLLinkElement).media = 'all';
            }}
          />
          <noscript>
            <link
              href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
              rel="stylesheet"
            />
          </noscript>
          {/* <Script
            async
            strategy="beforeInteractive"
            onError={(e: any) => {
              console.error('Script (naver) failed to load', e);
            }}
            src={`https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${process.env.NAVER_MAP_KEY}`}
          />
          <Script
            async
            strategy="beforeInteractive"
            onError={(e: any) => {
              console.error('Script (kakao) failed to load', e);
            }}
            src={`https://developers.kakao.com/sdk/js/kakao.js`}
          /> */}
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
