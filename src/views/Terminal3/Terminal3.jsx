'use client';

import React from 'react';
import './Terminal3.css';
import { useLocale } from '../../i18n/LocaleContext';

const IMG_FRONT = encodeURI('/3rdTerminal/Hazrat Shahjalal International Airport Terminal 3.png');
const IMG_AERIAL = encodeURI('/3rdTerminal/WhatsApp Image 2026-12-19 at 2.44.06 PM.jpeg');

const Terminal3 = () => {
  const { t } = useLocale();
  const intro = t('terminal3.intro') || [];
  const overview = t('terminal3.overview') || {};
  const facilities = t('terminal3.facilities') || {};
  const cooperation = t('terminal3.cooperation') || {};
  const benefits = t('terminal3.benefits') || {};
  const challenges = t('terminal3.challenges') || {};
  const conclusion = t('terminal3.conclusion') || {};

  return (
    <main className="terminal3">
      <section className="terminal3__hero">
        <figure className="terminal3__hero-media">
          <img
            className="terminal3__hero-img terminal3__hero-img--a"
            src={IMG_FRONT}
            alt={t('terminal3.imgAlt1')}
            loading="eager"
            decoding="async"
          />
          <img
            className="terminal3__hero-img terminal3__hero-img--b"
            src={IMG_AERIAL}
            alt={t('terminal3.imgAlt2')}
            loading="eager"
            decoding="async"
          />
        </figure>

        <div className="terminal3__hero-inner">
          <div className="terminal3__panel">
            <span className="terminal3__eyebrow">{t('terminal3.eyebrow')}</span>
            <h1 className="terminal3__title">{t('terminal3.title')}</h1>
            {intro.map((p) => (
              <p key={p} className="terminal3__lead">{p}</p>
            ))}
          </div>

          <dl className="terminal3__stats">
            {(overview.items || []).map((item) => (
              <div key={item.label} className="terminal3__stat">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="terminal3__shell">
        <section className="terminal3__section terminal3__split">
          <div>
            <h2>{facilities.title}</h2>
            <p>{facilities.intro}</p>
            <ul className="terminal3__list">
              {(facilities.items || []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{facilities.outro}</p>
          </div>
          <figure className="terminal3__figure">
            <img src={IMG_AERIAL} alt={t('terminal3.imgAlt2')} loading="lazy" decoding="async" />
          </figure>
        </section>

        <section className="terminal3__section">
          <h2>{cooperation.title}</h2>
          {(cooperation.paragraphs || []).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className="terminal3__section">
          <h2>{benefits.title}</h2>
          <p>{benefits.intro}</p>
          <div className="terminal3__cards">
            {(benefits.items || []).map((item, i) => (
              <article key={item.title} className="terminal3__card">
                <span className="terminal3__card-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="terminal3__section">
          <h2>{challenges.title}</h2>
          {(challenges.paragraphs || []).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className="terminal3__section terminal3__conclusion">
          <h2>{conclusion.title}</h2>
          {(conclusion.paragraphs || []).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      </div>
    </main>
  );
};

export default Terminal3;
