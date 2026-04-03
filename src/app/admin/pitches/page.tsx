import styles from '../Admin.module.css';
import { Eye, CheckCircle, XCircle, FileText, ExternalLink } from 'lucide-react';

export default function AdminPitchesPage() {
  const pitches = [
    { id: 1, founder: "Rahul Sharma", company: "EcoTech", stage: "Pre-seed", website: "ecotech.com", status: "Pending" },
    { id: 2, founder: "Priya Patel", company: "FinFlow", stage: "Seed", website: "finflow.io", status: "Approved" },
    { id: 3, founder: "Amit Verma", company: "AgriSmart", stage: "Idea", website: "agrismart.in", status: "Rejected" },
    { id: 4, founder: "Sneha Reddy", company: "SwiftLog", stage: "MVP", website: "swiftlog.com", status: "Pending" },
  ];

  return (
    <div className={styles.adminPage}>
      <div className={styles.pageHeader}>
        <h2>Pitch Submissions</h2>
        <p>Review and manage startup pitches from the community.</p>
      </div>

      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Company</th>
              <th>Founder</th>
              <th>Stage</th>
              <th>Website</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pitches.map((pitch) => (
              <tr key={pitch.id}>
                <td className={styles.bold}>{pitch.company}</td>
                <td>{pitch.founder}</td>
                <td>{pitch.stage}</td>
                <td>
                  <a href={`https://${pitch.website}`} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    {pitch.website} <ExternalLink size={14} />
                  </a>
                </td>
                <td>
                  <span className={`${styles.status} ${pitch.status === 'Approved' ? styles.statusSub : pitch.status === 'Pending' ? styles.statusPending : styles.statusReject}`}>
                    {pitch.status}
                  </span>
                </td>
                <td className={styles.actions}>
                  <button className={styles.iconBtn}><Eye size={16} /></button>
                  <button className={`${styles.iconBtn} ${styles.success}`}><CheckCircle size={16} /></button>
                  <button className={`${styles.iconBtn} ${styles.danger}`}><XCircle size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </tbody>
      </div>
    </div>
  );
}
