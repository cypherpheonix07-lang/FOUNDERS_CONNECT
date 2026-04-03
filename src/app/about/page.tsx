import styles from './About.module.css';
import { Target, Rocket, Users, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className={styles.aboutPage}>
      <section className={styles.hero}>
        <div className="container">
          <span className={styles.badge}>Our Story</span>
          <h1>Empowering the Next Generation of Visionaries</h1>
          <p>Founders Connect is more than just a platform; it&apos;s a thriving ecosystem where innovation meets opportunity.</p>
        </div>
      </section>

      <section className={styles.vision}>
        <div className="container">
          <div className={styles.visionGrid}>
            <div className={styles.visionText}>
              <h2>Who We Are</h2>
              <p>
                Founded in 2024, Founders Connect was born out of a simple observation: 
                The startup world is filled with brilliant minds, but connecting them with the right resources, 
                investors, and mentors is often the biggest hurdle.
              </p>
              <p>
                We serve as a bridges between the stages of a startup, from ideation to scaling, 
                by providing a dedicated space for networking, knowledge sharing, and funding.
              </p>
            </div>
            <div className={styles.visionImage}>
              <div className={styles.imagePlaceholder}>
                <Users size={120} color="var(--primary-purple)" opacity={0.2} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.mission}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Our Mission</h2>
            <p>We are driven by three core pillars that define everything we do.</p>
          </div>
          <div className={styles.pillarGrid}>
            <div className={styles.pillar}>
              <div className={styles.iconBox}>
                <Users size={32} />
              </div>
              <h3>Community First</h3>
              <p>Building meaningful relationships between founders to share experiences and grow together.</p>
            </div>
            <div className={styles.pillar}>
              <div className={styles.iconBox}>
                <Target size={32} />
              </div>
              <h3>Strategic Growth</h3>
              <p>Connecting startups with investors who provide not just capital, but strategic value.</p>
            </div>
            <div className={styles.pillar}>
              <div className={styles.iconBox}>
                <Rocket size={32} />
              </div>
              <h3>Scaling Innovation</h3>
              <p>Providing the tools and opportunities needed to take a startup from MVP to Market Leader.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.whatWeDo}>
        <div className="container">
          <div className={styles.contentWrapper}>
            <h2>What We Do</h2>
            <ul className={styles.todoList}>
              <li>
                <strong>Curated Events:</strong> We host monthly networking meetups, pitch days, and workshops.
              </li>
              <li>
                <strong>Funding Access:</strong> We bridge the gap between early-stage startups and Angel Investors/VCs.
              </li>
              <li>
                <strong>Exclusive Membership:</strong> Our annual membership provides priority access to all our offerings and partner perks.
              </li>
              <li>
                <strong>Pitch Reviews:</strong> We provide expert feedback on pitch decks to help founders improve their chances of funding.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
