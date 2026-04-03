import styles from './Pitch.module.css';
import { Send, Upload, Info } from 'lucide-react';

export default function SubmitPitchPage() {
  return (
    <div className={styles.pitchPage}>
      <section className={styles.hero}>
        <div className="container">
          <span className={styles.badge}>Get Funded</span>
          <h1>Submit Your Pitch</h1>
          <p>Get your startup in front of top Angel Investors and VCs from the Founders Connect network.</p>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className="container">
          <div className={styles.formCard}>
            <div className={styles.alert}>
              <Info size={20} />
              <p>Founders Connect members get priority review and feedback on their pitch decks.</p>
            </div>
            
            <form className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="founderName">Founder Name</label>
                  <input type="text" id="founderName" name="founderName" placeholder="Full Name" required />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="startupName">Startup Name</label>
                  <input type="text" id="startupName" name="startupName" placeholder="Startup Name" required />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="websiteUrl">Website URL</label>
                <input type="url" id="websiteUrl" name="websiteUrl" placeholder="https://yourstartup.com" required />
              </div>

              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="pitchDeck">Pitch Deck Link (Google Drive/Dropbox)</label>
                  <input type="url" id="pitchDeck" name="pitchDeck" placeholder="Link to your deck" required />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="stage">Startup Stage</label>
                  <select id="stage" name="stage" required>
                    <option value="">Select Stage</option>
                    <option value="idea">Idea Stage</option>
                    <option value="mvp">MVP / Early Traction</option>
                    <option value="growth">Growth Stage</option>
                    <option value="seriesA">Series A+</option>
                  </select>
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="description">Brief Description (max 300 words)</label>
                <textarea id="description" name="description" placeholder="Tell us what you're building..." rows={6} required></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                <Send size={18} /> Submit Pitch
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
