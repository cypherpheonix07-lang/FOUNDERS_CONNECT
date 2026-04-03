import Link from 'next/link'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={`${styles.container} container`}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>FC</div>
          <span className={styles.logoText}>Founders Connect</span>
        </Link>
        <ul className={styles.navLinks}>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/events">Events</Link></li>
          <li><Link href="/membership">Membership</Link></li>
          <li><Link href="/speakers">Speakers</Link></li>
          <li><Link href="/partners">Partners</Link></li>
          <li><Link href="/pitch">Submit Pitch</Link></li>
          <li><Link href="/contact">Contact</Link></li>
          <li><Link href="/auth/login" className={styles.loginBtn}>Login</Link></li>
        </ul>
      </div>
    </nav>
  )
}
