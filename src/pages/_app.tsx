import '../styles/globals.css';
import React from 'react';
import type { AppProps } from 'next/app';
import { IntlProvider } from 'next-intl';

// Las páginas se generan completas en el HTML estático (contenido, canonical y
// etiquetas og:), para que Google y las vistas previas de LinkedIn o WhatsApp las lean.
function MyApp({ Component, pageProps }: AppProps) {
  const { messages, locale, ...rest } = pageProps;

  return (
    <IntlProvider messages={messages ?? {}} locale={locale ?? 'es'} timeZone="America/Bogota">
      <Component {...rest} locale={locale} />
    </IntlProvider>
  );
}

export default MyApp;
