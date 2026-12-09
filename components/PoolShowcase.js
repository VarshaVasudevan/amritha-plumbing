import Image from 'next/image';
import styles from './PoolShowcase.module.css';

const features = [
  'Pool water circulation lines',
  'Inlet & outlet connections',
  'Drainage & overflow systems',
  'Pump & filtration connections',
];

export default function PoolShowcase() {
  return (
    <section id="pool" className={styles.section}>
      <div className={styles.bgGlow}></div>
      <div className="container">
        <div className={styles.grid}>
          {/* LEFT — Large Image */}
          <div className={styles.imageSide}>
            <div className={styles.imageFrame}>
              <Image
                src="/images/pool.jpg"
                alt="Swimming Pool Plumbing by Amrutha Plumbing Solutions"
                fill
                sizes="(max-width: 900px) 100vw, 600px"
                className={styles.image}
                priority
              />
              <div className={styles.imageBadge}>
                <span>🏊</span>
                <div>
                  <strong>Pool Plumbing</strong>
                  <small>Precision Engineered</small>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Content */}
          <div className={styles.contentSide}>
            <span className={styles.eyebrow}>Specialized Service</span>
            <h2 className={styles.title}>
              Swimming Pool <span>Plumbing</span>
            </h2>
            <p className={styles.desc}>
              Precision plumbing for reliable pool systems. Designed and executed with
              attention to flow, connections and reliable operation — so your pool works
              flawlessly, season after season.
            </p>

            <ul className={styles.features}>
              {features.map((f, i) => (
                <li key={i}>
                  <span className={styles.check}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <strong>100%</strong>
                <span>Leak-Free</span>
              </div>
              <div className={styles.stat}>
                <strong>30+</strong>
                <span>Years Experience</span>
              </div>
              <div className={styles.stat}>
                <strong>24/7</strong>
                <span>Reliable Flow</span>
              </div>
            </div>

            <div className={styles.actions}>
              <a href="#contact" className={styles.primaryBtn}>
                Get a Quote
              </a>
              <a href="tel:+919746172842" className={styles.secondaryBtn}>
                📞 9746 172842
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}