import Link from 'next/link';
import styles from './Membership.module.css';
import { Check, Shield, Zap, Target, Star, HelpCircle } from 'lucide-react';

const BENEFITS = [
  {
    title: "Exclusive Events",
    description: "Get priority access to our monthly networking meetups, pitch days, and workshops.",
    icon: <Zap size={24} />
  },
  {
    title: "Priority Networking",
    description: "Direct introductions to potential partners, mentors, and fellow founders.",
    icon: <Target size={24} />
  },
  {
    title: "Investor Access",
    description: "Exclusive opportunities to pitch to our network of Angel Investors and VCs.",
    icon: <Shield size={24} />
  },
  {
    title: "Partner Perks",
    description: "Access to over ₹5 Lakhs worth of credits from partners like AWS, Stripe, and more.",
    icon: <Star size={24} />
  }
];

const FAQS = [
  {
    question: "What is included in the ₹999 annual membership?",
    answer: "The annual membership includes priority access to all events, exclusive member-only workshops, access to our community Slack/WhatsApp groups, and partner credits."
  },
  {
    question: "How long does the membership last?",
    answer: "The membership is valid for 12 months from the date of purchase and is renewable annually."
  },
  {
    question: "Can I get a refund if I'm not satisfied?",
    answer: "We offer a 7-day no-questions-asked refund policy if you haven't attended any exclusive events or used any partner perks."
  },
  {
    question: "Are event tickets included in the membership?",
    answer: "Members get significantly discounted tickets or free entry to most of our events, while non-members pay the full price."
  }
];

export default function MembershipPage() {
  return (
    <div className={styles.membershipPage}>
      <section className={styles.hero}>
        <div className="container">
          <span className={styles.badge}>Join the Elite</span>
          <h1>Accelerate Your Startup Journey</h1>
          <p>Get the resources, connections, and visibility you need with the Founders Connect Annual Membership.</p>
        </div>
      </section>

      <section className={styles.pricingSection}>
        <div className="container">
          <div className={styles.pricingCard}>
            <div className={styles.pricingHeader}>
              <h2>Annual Membership</h2>
              <p>Everything you need to grow your startup community presence.</p>
            </div>
            <div className={styles.price}>
              <span className={styles.currency}>₹</span>
              <span className={styles.amount}>999</span>
              <span className={styles.period}>/ year</span>
            </div>
            <ul className={styles.featureList}>
              <li><Check size={20} color="var(--primary-purple)" /> Priority Event Registration</li>
              <li><Check size={20} color="var(--primary-purple)" /> Access to Member-only Slack/WhatsApp</li>
              <li><Check size={20} color="var(--primary-purple)" /> Monthly VC Office Hours</li>
              <li><Check size={20} color="var(--primary-purple)" /> Startup Toolkit & Partner Credits</li>
              <li><Check size={20} color="var(--primary-purple)" /> Quarterly Pitch Deck Reviews</li>
              <li><Check size={20} color="var(--primary-purple)" /> Direct Introductions to Investors</li>
            </ul>
            <button className={styles.buyBtn}>Buy Membership Now</button>
            <p className={styles.secureText}>Secure payment via Stripe/Razorpay</p>
          </div>
        </div>
      </section>

      <section className={styles.benefitsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Why Join Founders Connect?</h2>
            <p>Beyond the basics, we provide real value that moves the needle for your startup.</p>
          </div>
          <div className={styles.benefitsGrid}>
            {BENEFITS.map((benefit, index) => (
              <div key={index} className={styles.benefitCard}>
                <div className={styles.iconBox}>{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.faqSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className={styles.faqGrid}>
            {FAQS.map((faq, index) => (
              <div key={index} className={styles.faqItem}>
                <h3><HelpCircle size={20} color="var(--primary-purple)" /> {faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
