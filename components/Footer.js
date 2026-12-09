import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logoRow}>
              <div className={styles.logoIcon}>A</div>
              <div className={styles.logoText}>
                AMRUTHA <span>PLUMBING</span>
              </div>
            </div>
            <p className={styles.tagline}>
              30 Years of Professional Experience. Quality • Precision • Perfect Finish.
            </p>
          </div>

          <div className={styles.linksCol}>
            <h4>Services</h4>
            <a href="#services">Bathroom Plumbing</a>
            <a href="#services">Kitchen Plumbing</a>
            <a href="#services">Concealed Works</a>
            <a href="#services">Swimming Pool</a>
          </div>

          <div className={styles.linksCol}>
            <h4>Contact</h4>
            <a href="tel:+919746172842">📞 9746 172842</a>
            <a href="https://wa.me/919746172842">💬 WhatsApp</a>
            <span>R. Ranjith — Proprietor</span>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Amrutha Plumbing Solutions. All rights reserved.</p>
          <p>Quality Work • Professional Service • Customer Satisfaction</p>
        </div>
      </div>
    </footer>
  );
}