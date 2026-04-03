import Link from 'next/link';
import styles from './Admin.module.css';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  FileText, 
  Award, 
  Settings, 
  LogOut,
  UserCheck
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h3>FC Admin</h3>
        </div>
        <nav className={styles.nav}>
          <Link href="/admin" className={styles.navItem}>
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link href="/admin/events" className={styles.navItem}>
            <Calendar size={20} /> Events
          </Link>
          <Link href="/admin/users" className={styles.navItem}>
            <Users size={20} /> Users
          </Link>
          <Link href="/admin/membership" className={styles.navItem}>
            <UserCheck size={20} /> Memberships
          </Link>
          <Link href="/admin/pitches" className={styles.navItem}>
            <FileText size={20} /> Pitches
          </Link>
          <Link href="/admin/speakers" className={styles.navItem}>
            <Award size={20} /> Speakers
          </Link>
          <Link href="/admin/settings" className={styles.navItem}>
            <Settings size={20} /> Settings
          </Link>
        </nav>
        <div className={styles.sidebarFooter}>
          <Link href="/" className={styles.navItem}>
            <LogOut size={20} /> Exit Admin
          </Link>
        </div>
      </aside>
      <main className={styles.mainContent}>
        <header className={styles.adminHeader}>
          <h2>Administrator Control Panel</h2>
          <div className={styles.adminUser}>
            <span>Welcome, Admin</span>
            <div className={styles.avatar}>A</div>
          </div>
        </header>
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  );
}
