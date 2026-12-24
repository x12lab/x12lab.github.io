import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

const storeUrl = 'https://apps.garmin.com/apps/a10244aa-1158-4adb-a83d-440b3189acec';
const copy = {
  en: {
    title: 'Documentation',
    description: 'User guides for x12lab applications.',
    subtitle: 'Understand the cost of your run',
    productDescription: 'Get more from your Garmin running data. Explore beat cost, grade and grade-adjusted pace, heart-rate kinetics, drift and estimated fat and carbohydrate oxidation.',
    guide: 'Read the user guide',
    store: 'Get it on Connect IQ',
    imageAlt: 'Cost of Running on a Garmin watch showing Net Beat Cost',
  },
  ru: {
    title: 'Документация',
    description: 'Руководства пользователя приложений x12lab.',
    subtitle: 'Поймите стоимость своего бега',
    productDescription: 'Узнайте больше о своих пробежках с Garmin: пульсовая стоимость, уклон и скорректированный темп, кинетика пульса, дрейф и оценки окисления жиров и углеводов.',
    guide: 'Руководство пользователя',
    store: 'Скачать в Connect IQ',
    imageAlt: 'Cost of Running на часах Garmin: пульсовая стоимость бега',
  },
};
export default function Home() {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const t = copy[currentLocale] || copy.en;
  const watchImage = useBaseUrl('img/cost-of-running/net-beat-cost-watch.webp');
  const mountainImage = useBaseUrl('img/cost-of-running/mountain-run.png');
  return (
    <Layout title={t.title} description={t.description}>
      <main className={styles.main}>
        <header className={styles.header}>
          <h1>{t.title}</h1>
          <p>{t.description}</p>
        </header>
        <section className={styles.product} aria-labelledby="product-title">
          <div className={styles.content}>
            <h2 id="product-title">Cost of Running</h2>
            <p className={styles.lead}>{t.subtitle}</p>
            <p>{t.productDescription}</p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/cost-of-running/">{t.guide}</Link>
              <a className="button button--outline button--primary button--lg" href={storeUrl}>{t.store}</a>
            </div>
          </div>
          <div className={styles.watchPanel}><img src={watchImage} alt={t.imageAlt} width="398" height="554" fetchPriority="high"/></div>
          <div className={styles.preview}>
            <img src={mountainImage} alt={currentLocale === 'ru' ? 'Графики высоты, уклона и скорректированного темпа горной тренировки' : 'Elevation, grade and grade-adjusted pace of a mountain run'} loading="lazy" />
          </div>
        </section>
      </main>
    </Layout>
  );
}
