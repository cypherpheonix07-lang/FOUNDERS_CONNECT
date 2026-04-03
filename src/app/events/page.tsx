import Link from 'next/link';
import styles from './Events.module.css';
import { Calendar, MapPin, Filter, Search } from 'lucide-react';

const EVENTS = [
  {
    id: 1,
    name: "Founders Connect Pitch Day #15",
    date: "April 20, 2026",
    time: "5:00 PM IST",
    location: "Virtual / Zoom",
    type: "Pitching",
    description: "Watch selected startups pitch their ideas to a panel of expert investors.",
  },
  {
    id: 2,
    name: "Startup Networking Mixer",
    date: "April 25, 2026",
    time: "6:30 PM IST",
    location: "Bangalore, Indiranagar",
    type: "Networking",
    description: "Informal networking for founders and tech enthusiasts. Drinks and snacks included.",
  },
  {
    id: 3,
    name: "VC Q&A: Focus on Fintech",
    date: "May 02, 2026",
    time: "4:00 PM IST",
    location: "Virtual",
    type: "Workshop",
    description: "Exclusive session for members to ask VCs about the current fintech landscape.",
  },
  {
    id: 4,
    name: "Founder Wellness Workshop",
    date: "May 10, 2026",
    time: "10:00 AM IST",
    location: "Goa / Hybrid",
    type: "Wellness",
    description: "A deep dive into mental health and sustainable work practices for founders.",
  },
];

export default function EventsPage() {
  return (
    <div className={styles.eventsPage}>
      <section className={styles.hero}>
        <div className="container">
          <h1>Community Events</h1>
          <p>Join our upcoming meetups, pitch days, and workshops designed for the startup ecosystem.</p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.searchBar}>
            <div className={styles.inputWrapper}>
              <Search size={20} />
              <input type="text" placeholder="Search events..." />
            </div>
            <div className={styles.filterGroup}>
              <button className={styles.filterBtn}>
                <Filter size={18} /> Filter by Type
              </button>
              <button className={styles.filterBtn}>
                <Calendar size={18} /> All Dates
              </button>
            </div>
          </div>

          <div className={styles.eventsList}>
            {EVENTS.map((event) => (
              <div key={event.id} className={styles.eventCard}>
                <div className={styles.eventDate}>
                  <span className={styles.month}>{event.date.split(' ')[0]}</span>
                  <span className={styles.day}>{event.date.split(' ')[1].replace(',', '')}</span>
                </div>
                <div className={styles.eventInfo}>
                  <div className={styles.header}>
                    <span className={styles.typeBadge}>{event.type}</span>
                    <h3>{event.name}</h3>
                  </div>
                  <p className={styles.details}>
                    <Calendar size={16} /> {event.date} • {event.time}
                  </p>
                  <p className={styles.details}>
                    <MapPin size={16} /> {event.location}
                  </p>
                  <p className={styles.description}>{event.description}</p>
                </div>
                <div className={styles.eventAction}>
                  <Link href={`/events/booking?id=${event.id}`} className={styles.registerBtn}>
                    View/Register
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
