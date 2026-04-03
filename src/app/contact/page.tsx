import styles from './Contact.module.css';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className={styles.contactPage}>
      <section className={styles.hero}>
        <div className="container">
          <h1>Get in Touch</h1>
          <p>Have questions about membership, events, or partnerships? We&apos;re here to help.</p>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.contactInfo}>
              <h2>Contact Information</h2>
              <p>Reach out to us through any of these channels or fill out the form.</p>
              
              <div className={styles.infoList}>
                <div className={styles.infoItem}>
                  <Mail size={24} />
                  <div>
                    <h4>Email</h4>
                    <p>hello@foundersconnect.in</p>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <Phone size={24} />
                  <div>
                    <h4>Phone / WhatsApp</h4>
                    <p>+91 98765 43210</p>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <MapPin size={24} />
                  <div>
                    <h4>Location</h4>
                    <p>HSR Layout, Bangalore, Karnataka, India</p>
                  </div>
                </div>
              </div>

              <div className={styles.socials}>
                <h3>Follow Us</h3>
                {/* Social icons placeholders */}
                <div className={styles.socialIcons}>
                  <span>Twitter</span>
                  <span>LinkedIn</span>
                  <span>Instagram</span>
                </div>
              </div>
            </div>

            <div className={styles.formCard}>
              <form className={styles.form}>
                <div className={styles.inputGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" required />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="email">Email address</label>
                  <input type="email" id="email" name="email" placeholder="you@example.com" required />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="subject">Subject</label>
                  <select id="subject" name="subject" required>
                    <option value="">Select a subject</option>
                    <option value="membership">Membership Query</option>
                    <option value="events">Events Query</option>
                    <option value="partners">Partnership Query</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" placeholder="How can we help?" rows={5} required></textarea>
                </div>
                <button type="submit" className={styles.submitBtn}>
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
