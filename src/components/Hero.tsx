import React from 'react';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.ripple1} />
      <div className={styles.ripple2} />
      <div className={styles.ripple3} />
      <div className={styles.content}>
        <p className={styles.tagline}>Est. 1962 · Washington, Maine</p>
        <h1 className={styles.title}>
          Muscongus Pond<br />
          <span>Association</span>
        </h1>
        <p className={styles.subtitle}>
          Protecting and celebrating the natural beauty of Muscongus Pond<br />
          for generations of families, neighbors, and friends.
        </p>
        <div className={styles.buttons}>
          <button className={styles.btnPrimary} onClick={() => scrollTo('membership')}>
            Pay Annual Dues
          </button>
          <button className={styles.btnSecondary} onClick={() => scrollTo('about')}>
            Learn More
          </button>
        </div>
      </div>
      <div className={styles.scrollIndicator} onClick={() => scrollTo('about')}>
        <span>↓</span>
      </div>
    </section>
  );
};

export default Hero;
