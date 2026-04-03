import styles from '../Admin.module.css';
import { Plus, Edit, Trash2, Calendar } from 'lucide-react';

export default function AdminEventsPage() {
  const events = [
    { id: 1, name: "Founders Mixer", date: "April 20, 2026", type: "Networking", status: "Published" },
    { id: 2, name: "VC Networking", date: "April 25, 2026", type: "Pitching", status: "Published" },
    { id: 3, name: "Pitch Day #15", date: "May 02, 2026", type: "Pitching", status: "Draft" },
  ];

  return (
    <div className={styles.adminPage}>
      <div className={styles.pageHeader}>
        <h2>Manage Events</h2>
        <button className={styles.addBtn}><Plus size={18} /> Add New Event</button>
      </div>

      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Event Name</th>
              <th>Date</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td className={styles.bold}>{event.name}</td>
                <td>{event.date}</td>
                <td>{event.type}</td>
                <td><span className={`${styles.status} ${event.status === 'Published' ? styles.statusSub : styles.statusPending}`}>{event.status}</span></td>
                <td className={styles.actions}>
                  <button className={styles.iconBtn}><Edit size={16} /></button>
                  <button className={`${styles.iconBtn} ${styles.danger}`}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
