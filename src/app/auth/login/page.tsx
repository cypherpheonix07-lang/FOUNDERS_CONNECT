import Link from 'next/link';
import styles from '../Auth.module.css';
import { login, signInWithGoogle } from '../actions';

export default function LoginPage({
  searchParams,
}: {
  searchParams: { message: string; error: string; success: string };
}) {
  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h2>Welcome Back</h2>
        <p className={styles.subtitle}>Log in to access your dashboard and network.</p>

        <form action={login} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input name="email" type="email" placeholder="you@example.com" required />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <div className={styles.labelHeader}>
              <Link href="/auth/forgot" className={styles.labelLink}>Forgot password?</Link>
            </div>
            <input name="password" type="password" placeholder="••••••••" required />
          </div>

          {searchParams.error && <p className={styles.error}>{searchParams.error}</p>}
          {searchParams.success && <p className={styles.success}>{searchParams.success}</p>}

          <button type="submit" className={styles.authBtn}>Log In</button>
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
          Don&apos;t have an account? <Link href="/auth/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
