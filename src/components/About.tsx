import React from 'react';
import styles from './About.module.css';

const stats = [
  { value: '327', label: 'Acres' },
  { value: '62+', label: 'Years Active' },
  { value: '85', label: 'Member Families' },
  { value: '28\'', label: 'Max Depth' },
];

const About: React.FC = () => {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Our Community</p>
          <h2 className={styles.title}>Stewards of the Pond</h2>
        </div>

        <div className={styles.grid}>
          <div className={styles.text}>
            <p>
              The Muscongus Pond Association has united lakeside residents, cottagers, and 
              friends of the pond since 1962. Nestled in the heart of Washington, Maine, 
              Muscongus Pond is a gem of the midcoast — clear water, wooded shores, 
              and a community that cares deeply about preserving what makes it special.
            </p>
            <p>
              Our association works year-round to monitor water quality, coordinate 
              invasive species management, advocate for sound environmental policy, 
              and bring our community together through seasonal events and shared stewardship.
            </p>
            <p>
              Whether you're a year-round resident or a summer family who has returned 
              for decades, there's a place for you here. Membership dues directly fund 
              water testing, milfoil treatment, shoreline education, and community events.
            </p>
          </div>

          <div className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.pillars}>
          {[
            { icon: '💧', title: 'Water Quality', desc: 'Annual testing and monitoring of water clarity, pH, and invasive species.' },
            { icon: '🌿', title: 'Conservation', desc: 'Milfoil and invasive weed management to protect native ecosystems.' },
            { icon: '🤝', title: 'Community', desc: 'Annual meetings, lake sweeps, and events for all ages.' },
            { icon: '📣', title: 'Advocacy', desc: 'Working with town and state officials on policies that protect the pond.' },
          ].map((p) => (
            <div key={p.title} className={styles.pillar}>
              <div className={styles.pillarIcon}>{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
