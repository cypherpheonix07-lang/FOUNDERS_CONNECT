import styles from '../Admin.module.css';
import { Mail, Shield, UserX, UserCheck } from 'lucide-react';

export default function AdminUsersPage() {
  const users = [
    { id: 1, name: "Rahul Sharma", email: "rahul@ecotech.com", membership: "Active", joinDate: "Jan 12, 2026" },
    { id: 2, name: "Priya Patel", email: "priya@finflow.io", membership: "Expiring", joinDate: "Feb 05, 2026" },
    { id: 3, name: "Amit Verma", email: "amit@agrismart.in", membership: "None", joinDate: "March 20, 2026" },
    { id: 4, name: "Sneha Reddy", email: "sneha@swiftlog.com", membership: "Active", joinDate: "Jan 30, 2026" },
  ];

  return (
    <div className={styles.adminPage}>
      <div className={styles.pageHeader}>
        <h2>Registered Users</h2>
        <div className={styles.pageStats}>
          <p>Total Users: <span>1,284</span></p>
        </div>
      </div>

      <div className={styles.card}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email</th>
              <th>Join Date</th>
              <th>Membership</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className={styles.bold}>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.joinDate}</td>
                <td>
                  <span className={`${styles.status} ${user.membership === 'Active' ? styles.statusSub : user.membership === 'Expiring' ? styles.statusPending : ''}`}>
                    {user.membership}
                  </span>
                </td>
                <td className={styles.actions}>
                  <button className={styles.iconBtn}><Shield size={16} /></button>
                  <button className={`${styles.iconBtn} ${styles.danger}`}><UserX size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
