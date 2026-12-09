import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.card}>
          <div className={styles.left}>
            <h2 className={styles.title}>Let&apos;s Build It Right.</h2>
            <p className={styles.subtitle}>
              Professional plumbing solutions for homes and projects where quality,
              precision and finishing matter.
            </p>
            <div className={styles.details}>
              <div className={styles.item}>
                <span className={styles.icon}>👤</span>
                <div>
                  <strong>R. Ranjith</strong>
                  <span>Proprietor</span>
                </div>
              </div>
              <div className={styles.item}>
                <span className={styles.icon}>📞</span>
                <div>
                  <strong>Call / WhatsApp</strong>
                  <a href="tel:+919746172842">9746 172842</a>
                </div>
              </div>
              <div className={styles.item}>
                <span className={styles.icon}>⭐</span>
                <div>
                  <strong>30 Years</strong>
                  <span>Professional Experience</span>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.right}>
            <div className={styles.badgeBox}>
              <h3>Quality Work</h3>
              <p>Professional Service • Customer Satisfaction</p>
            </div>
            <a href="tel:+919746172842" className={styles.ctaBtn}>
              📞 Call Now
            </a>
            <a
              href="https://wa.me/919746172842"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.waBtn}
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}