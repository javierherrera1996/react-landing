import {DocumentProps, Head, Html, Main, NextScript} from 'next/document';

// next/document <Head /> vs next/head <Head />
//
// next/document Head is rendered once on the server. This is different from next/head which will
// rebuild the next/head fields each time it's called, and won't overwrite next/document's Head.

export default function Document({__NEXT_DATA__}: DocumentProps) {
  // Las páginas en inglés viven bajo /en (ver src/utils/i18nStatic.ts)
  const lang = /^\/en(\/|$)/.test(__NEXT_DATA__.page) ? 'en' : 'es';
  return (
    <Html lang={lang}>
      <Head>
        <meta charSet="utf-8" />
        {/* google translate breaks react:
          - https://github.com/facebook/react/issues/11538
          - https://bugs.chromium.org/p/chromium/issues/detail?id=872770 */}
        <meta content="notranslate" name="google" />
      </Head>
      <body className="bg-black">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
