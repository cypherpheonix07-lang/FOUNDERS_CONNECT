import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import { ArrowRight, Calendar, Users, Target, Rocket, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={`${styles.hero} animate-fade-in`}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1>Connecting Founders, Investors & Opportunities 🚀</h1>
            <p>The ultimate community platform for the startup ecosystem. Network, pitch, and grow with Founders Connect.</p>
            <div className={styles.heroCtas}>
              <Link href="/events" className={styles.primaryBtn}>Join Event</Link>
              <Link href="/pitch" className={styles.secondaryBtn}>Submit Pitch</Link>
              <Link href="/membership" className={styles.outlineBtn}>Get Membership</Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Snapshot */}
      <section className={styles.aboutSnapshot}>
        <div className="container">
          <div className={styles.snapContent}>
            <div className={styles.snapText}>
              <span className={styles.badge}>About Us</span>
              <h2>Building the Future, Together</h2>
              <p>
                Founders Connect is a premier hub designed to bridge the gap between ambitious entrepreneurs and strategic investors. 
                Our mission is to foster a collaborative environment where business opportunities are not just found, but created.
              </p>
              <Link href="/about" className={styles.textLink}>Learn more about our mission <ArrowRight size={16} /></Link>
            </div>
            <div className={styles.snapStats}>
              <div className={styles.statCard}>
                <h3>500+</h3>
                <p>Founders Connected</p>
              </div>
              <div className={styles.statCard}>
                <h3>50+</h3>
                <p>Investors onboarded</p>
              </div>
              <div className={styles.statCard}>
                <h3>₹10Cr+</h3>
                <p>Funding Facilitated</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className={styles.eventsPreview}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Upcoming Events</h2>
            <Link href="/events" className={styles.textLink}>View all events <ArrowRight size={16} /></Link>
          </div>
          <div className={styles.eventGrid}>
            {[1, 2, 3].map((i) => (
              <div key={i} className={styles.eventCard}>
                <div className={styles.eventImagePlaceholder}>
                  <Calendar size={48} color="var(--primary-purple)" />
                </div>
                <div className={styles.eventInfo}>
                  <span className={styles.eventTag}>Networking</span>
                  <h3>Founders Pitch Day #{i}</h3>
                  <p>April {15 + i}, 2026 • 5:00 PM IST</p>
                  <p className={styles.location}>Virtual / Bangalore</p>
                  <Link href={`/events/${i}`} className={styles.miniBtn}>Register Now</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers Preview */}
      <section className={styles.speakersPreview}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Featured Speakers</h2>
            <Link href="/speakers" className={styles.textLink}>Meet all speakers <ArrowRight size={16} /></Link>
          </div>
          <div className={styles.speakerGrid}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={styles.speakerCard}>
                <div className={styles.speakerPhotoPlaceholder}>
                  <Users size={40} color="var(--muted)" />
                </div>
                <h3>Expert Speaker {i}</h3>
                <p>CEO, Startup Success</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Highlight */}
      <section className={styles.membershipHighlight}>
        <div className="container">
          <div className={styles.membershipCard}>
            <div className={styles.memberInfo}>
              <span className={styles.badge}>Exclusive Access</span>
              <h2>FC Annual Membership</h2>
              <p className={styles.price}>₹999 <span>/ Year</span></p>
              <ul className={styles.benefits}>
                <li><ShieldCheck size={18} /> Exclusive Networking Events</li>
                <li><ShieldCheck size={18} /> Priority Pitch Submissions</li>
                <li><ShieldCheck size={18} /> Community Slack/WhatsApp Access</li>
                <li><ShieldCheck size={18} /> Partner Perks & Credits</li>
              </ul>
            </div>
            <div className={styles.memberCta}>
              <Link href="/membership" className={styles.ctaCardBtn}>Get Membership Now</Link>
              <p>Join 1000+ members today</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners/Sponsors */}
      <section className={styles.partners}>
        <div className="container">
          <p className={styles.partnerHeading}>Powered by & Partnered with</p>
          <div className={styles.partnerLogos}>
            <div className={styles.logoItem}>Bizsity</div>
            <div className={styles.logoItem}>Community Partner</div>
            <div className={styles.logoItem}>Media Partner</div>
            <div className={styles.logoItem}>Tech Partner</div>
          </div>
        </div>
      </section>
    </div>
  );
}
