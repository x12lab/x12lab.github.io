import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import styles from './index.module.css';

const storeUrl = 'https://apps.garmin.com/apps/a10244aa-1158-4adb-a83d-440b3189acec';
const copy = {
  en: {
    labTitle: 'Labowatory of Xperiments.',
    labSubtitle: 'No Hoomans Involved.',
    labJoke: "Wut? AI? Nah, haven't heard of it.",
    labBinary: '01001110 01100101 01110110 01100101 01110010',
    binaryLabel: 'Never, encoded in binary',
    title: 'Documentation',
    description: 'User guides for x12lab applications.',
    subtitle: 'Understand the cost of your run',
    productDescription: 'Get more from your Garmin running data. Explore beat cost, grade and grade-adjusted pace, heart-rate kinetics, drift and estimated fat and carbohydrate oxidation.',
    guide: 'Read the user guide',
    store: 'Get it on Connect IQ',
    imageAlt: 'Cost of Running on a Garmin watch showing Net Beat Cost',
  },
  ru: {
    labTitle: 'Labалатория Xпериментов',
    labSubtitle: 'без человеков',
    labJoke: 'Шта? ИИ? Не, не слышали.',
    labBinary: '11010000 10011101 11010000 10111000 11010000 10111010 11010000 10111110 11010000 10110011 11010000 10110100 11010000 10110000',
    binaryLabel: 'Никогда, в двоичном коде',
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
  const markLight = useBaseUrl('img/brand/mark-black.svg');
  const markDark = useBaseUrl('img/brand/mark-white.svg');
  return (
    <Layout title={t.title} description={t.description}>
      <main className={styles.main}>
        <header className={styles.identity}>
          <div className={styles.labLockup}>
            <ThemedImage className={styles.labMark} sources={{light: markLight, dark: markDark}} alt="x12lab" width={240} height={240} />
            <h1>{t.labTitle}{' '}<span>{t.labSubtitle}</span></h1>
          </div>
          <div className={styles.labAside}>
            <p>{t.labJoke}</p>
            <code className={styles.binary} aria-label={t.binaryLabel}>{t.labBinary}</code>
          </div>
        </header>
        <section className={styles.header} aria-labelledby="docs-title">
          <h2 id="docs-title">{t.title}</h2>
          <p>{t.description}</p>
        </section>
        <section className={styles.product} aria-labelledby="product-title">
          <div className={styles.content}>
            <h3 id="product-title">Cost of Running</h3>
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
