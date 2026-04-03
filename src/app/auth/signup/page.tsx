import Link from 'next/link';
import styles from '../Auth.module.css';
import { signup, signInWithGoogle } from '../actions';

export default function SignupPage({
  searchParams,
}: {
  searchParams: { message: string; error: string; success: string };
}) {
  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h2>Join Founders Connect</h2>
        <p className={styles.subtitle}>Unlock exclusive networking and opportunities.</p>

        <form action={signup} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input name="email" type="email" placeholder="you@example.com" required />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input name="password" type="password" placeholder="••••••••" required />
          </div>

          {searchParams.error && <p className={styles.error}>{searchParams.error}</p>}
          {searchParams.success && (
            <p className={styles.success}>Check your email to confirm your account!</p>
          )}

          <button type="submit" className={styles.authBtn}>Sign Up</button>
        </form>

        <div className={styles.divider}>
          <span>OR</span>
        </div>

        <form action={signInWithGoogle}>
          <button className={styles.googleBtn}>
            <img src="https://www.google.com/favicon.ico" alt="Google" width={18} height={18} />
            Continue with Google
          </button>
        </form>

        <p className={styles.footerText}>
          Already have an account? <Link href="/auth/login">Log In</Link>
        </p>
      </div>
    </div>
  );
}
