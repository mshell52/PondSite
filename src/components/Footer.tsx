import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.waves}>
        {[...Array(3)].map((_, i) => (
          <div key={i} className={`${styles.wave} ${styles[`wave${i + 1}` as keyof typeof styles]}`} />
        ))}
      </div>

      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span>🌊</span>
              <div>
                <div className={styles.logoMain}>Muscongus Pond Association</div>
                <div className={styles.logoSub}>Washington, Maine · Est. 1962</div>
              </div>
            </div>
            <p className={styles.tagline}>
              Protecting the pond for future generations through community stewardship, 
              environmental monitoring, and neighbor connection.
            </p>
          </div>

          <div className={styles.col}>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#pond">The Pond</a></li>
              <li><a href="#events">Events</a></li>
              <li><a href="#membership">Pay Dues</a></li>
            </ul>
          </div>

          <div className={styles.col}>
            <h4>Contact</h4>
            <address>
              <p>P.O. Box 47<br />Washington, ME 04574</p>
              <p>
                <a href="mailto:info@musconguspond.org">info@musconguspond.org</a>
              </p>
              <p>
                <a href="tel:+12075550147">(207) 555-0147</a>
              </p>
            </address>
          </div>

          <div className={styles.col}>
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Water Quality Reports</a></li>
              <li><a href="#">Invasive Species Guide</a></li>
              <li><a href="#">Bylaws (PDF)</a></li>
              <li><a href="#">Meeting Minutes</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} Muscongus Pond Association. All rights reserved.</p>
          <p className={styles.bottomLinks}>
            <a href="#">Privacy Policy</a>
            <span>·</span>
            <a href="#">Contact Webmaster</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
