import React from 'react';
import styles from './Events.module.css';

interface Event {
  date: string;
  month: string;
  title: string;
  description: string;
  location: string;
}

const events: Event[] = [
  {
    date: '14',
    month: 'Jun',
    title: 'Annual Lake Sweep',
    description: 'Join neighbors for our shoreline and underwater cleanup. Equipment provided.',
    location: 'Town Beach Launch',
  },
  {
    date: '28',
    month: 'Jun',
    title: 'Annual Meeting & Potluck',
    description: 'Annual membership meeting with updates on water quality, milfoil status, and upcoming projects. Bring a dish to share!',
    location: 'Hibbert\'s Shore, 5 PM',
  },
  {
    date: '19',
    month: 'Jul',
    title: 'Kids\' Fishing Derby',
    description: 'A beloved tradition — prizes for biggest, smallest, and most unusual catch.',
    location: 'Town Beach, 8–11 AM',
  },
  {
    date: '9',
    month: 'Aug',
    title: 'Loon Census Day',
    description: 'Maine Audubon volunteer count. Kayaks and canoes needed. All welcome.',
    location: 'Whole Pond, 7–9 AM',
  },
];

const Events: React.FC = () => {
  return (
    <section id="events" className={styles.events}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Mark Your Calendar</p>
          <h2 className={styles.title}>2025 Season Events</h2>
        </div>

        <div className={styles.grid}>
          {events.map((event) => (
            <div key={event.title} className={styles.card}>
              <div className={styles.dateBlock}>
                <div className={styles.dateNum}>{event.date}</div>
                <div className={styles.dateMonth}>{event.month}</div>
              </div>
              <div className={styles.info}>
                <h3 className={styles.eventTitle}>{event.title}</h3>
                <p className={styles.eventDesc}>{event.description}</p>
                <p className={styles.eventLocation}>📍 {event.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
