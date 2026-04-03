import styles from './Admin.module.css';
import { 
  Users, 
  Calendar, 
  FileText, 
  TrendingUp, 
  UserCheck,
  Clock
} from 'lucide-react';

export default function AdminDashboard() {
  // Mock data for the dashboard
  const stats = [
    { label: "Total Users", value: "1,284", icon: <Users size={20} /> },
    { label: "Active Members", value: "452", icon: <UserCheck size={20} /> },
    { label: "Total Events", value: "24", icon: <Calendar size={20} /> },
    { label: "Pitch Submissions", value: "86", icon: <FileText size={20} /> },
  ];

  const recentPitches = [
    { id: 1, founder: "Rahul Sharma", company: "EcoTech", stage: "Pre-seed", date: "2 hours ago" },
    { id: 2, founder: "Priya Patel", company: "FinFlow", stage: "Seed", date: "5 hours ago" },
    { id: 3, founder: "Amit Verma", company: "AgriSmart", stage: "Idea", date: "1 day ago" },
    { id: 4, founder: "Sneha Reddy", company: "SwiftLog", stage: "MVP", date: "2 days ago" },
  ];

  const upcomingEvents = [
    { id: 1, name: "Founders Mixer", date: "April 20, 2026", status: "Open" },
    { id: 2, name: "VC Networking", date: "April 25, 2026", status: "Full" },
    { id: 3, name: "Pitch Day", date: "May 02, 2026", status: "Open" },
  ];

  return (
    <div className={styles.dashboard}>
      <div className={styles.statsGrid}>
        {stats.map((stat, i) => (
          <div key={i} className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.purple}`}>{stat.icon}</div>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div className={styles.recentGrid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>Recent Pitch Submissions</h3>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Founder</th>
                <th>Company</th>
                <th>Stage</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentPitches.map((pitch) => (
                <tr key={pitch.id}>
                  <td>{pitch.founder}</td>
                  <td>{pitch.company}</td>
                  <td>{pitch.stage}</td>
                  <td><Clock size={14} style={{verticalAlign: 'middle'}} /> {pitch.date}</td>
                  <td><button className={styles.viewBtn}>View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3>Event Status Overview</h3>
          </div>
          <ul className={styles.eventList}>
            {upcomingEvents.map((event) => (
              <li key={event.id} className={styles.eventItem}>
                <div className={styles.eventDate}>
                  <Calendar size={18} />
                  <span>{event.date}</span>
                </div>
                <h4>{event.name}</h4>
                <span className={`${styles.status} ${event.status === 'Open' ? styles.statusSub : styles.statusPending}`}>
                  {event.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
