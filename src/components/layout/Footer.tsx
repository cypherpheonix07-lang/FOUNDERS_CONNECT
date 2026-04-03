import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} container`}>
        <div className={styles.mainInfo}>
          <div className={styles.logo}>FC <span>Founders Connect</span></div>
          <p className={styles.description}>
            Empowering the startup ecosystem by connecting visionaries, investors, and opportunities.
          </p>
          <div className={styles.socials}>
            {/* Social links placeholder */}
            <span>LinkedIn</span>
            <span>Twitter</span>
            <span>Instagram</span>
          </div>
        </div>
        <div className={styles.linksGrid}>
          <div className={styles.linkCol}>
            <h4>Company</h4>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/partners">Partners</Link>
          </div>
          <div className={styles.linkCol}>
            <h4>Community</h4>
            <Link href="/events">Events</Link>
            <Link href="/membership">Membership</Link>
            <Link href="/speakers">Speakers</Link>
          </div>
          <div className={styles.linkCol}>
            <h4>Resources</h4>
            <Link href="/pitch">Submit Pitch</Link>
            <Link href="/investors">Investors</Link>
            <Link href="/blog">Blog</Link>
          </div>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <div className="container">
          <p>© {currentYear} Founders Connect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
