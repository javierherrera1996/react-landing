import React from 'react';
import { useLocale } from 'next-intl';
import Layout from '../components/Layout';
import HomeHero from '../components/home/HomeHero';
import AgentFlow from '../components/home/AgentFlow';
import { ContactCta, Highlights, Journey, Projects, Services } from '../components/home/HomeSections';
import { homeContent } from '../data/home';
import { getLocaleStaticProps, withLocale, type SiteLocale } from '../utils/i18nStatic';
import { getHomePageSchema } from '../utils/structuredData';
import { PAGE_META } from '../utils/seoConstants';

/** Página de inicio con el tema Dusk (ver src/components/home y las clases d-* de globals.css). */
const HomePage: React.FC = () => {
  const locale: SiteLocale = useLocale() === 'en' ? 'en' : 'es';
  const content = homeContent[locale];

  return (
    <Layout
      title={PAGE_META.home.title}
      description={PAGE_META.home.description}
      keywords={PAGE_META.home.keywords}
      ogImage="/images/perfil.jpeg"
      structuredData={getHomePageSchema()}
      language={locale}
    >
      <div className="d-page">
        <HomeHero content={content.hero} />
        <AgentFlow content={content.agent} />
        <Highlights content={content.highlights} />
        <Services content={content.services} servicesHref={withLocale('/ai-engineering-services', locale)} />
        <Projects content={content.projects} />
        <Journey content={content.journey} />
        <ContactCta content={content.contact} />
      </div>
    </Layout>
  );
};

export default HomePage;

export const getStaticProps = getLocaleStaticProps('es');
