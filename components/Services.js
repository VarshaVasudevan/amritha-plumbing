import styles from './Services.module.css';

const services = [
  { icon: '🚿', title: 'Bathroom Plumbing', desc: 'Complete bathroom plumbing, concealed shower, mixer & diverter installation with hot & cold water lines.' },
  { icon: '🪠', title: 'Concealed Plumbing', desc: 'Precision concealed plumbing works with proper pressure & drainage planning for a clean finish.' },
  { icon: '🚰', title: 'Shower & Mixer', desc: 'Professional shower and mixer installation with accurate positioning and reliable connections.' },
  { icon: '🪞', title: 'Wash Basin & Sanitary', desc: 'Wash basin and sanitary fittings installation with proper water and drainage connections.' },
  { icon: '🍳', title: 'Kitchen Plumbing', desc: 'Kitchen sink installation, hot & cold water connections, waste & drainage, dishwasher plumbing.' },
  { icon: '🍽️', title: 'Dishwasher Plumbing', desc: 'Smart dishwasher plumbing with reliable connections and neat execution.' },
  { icon: '🚽', title: 'WC & Flush Tank', desc: 'WC installation, flush tank & flush plate installation with strong connections.' },
  { icon: '💧', title: 'Water Supply & Drainage', desc: 'Complete water supply and drainage systems designed for reliable operation.' },
  { icon: '🏊', title: 'Swimming Pool Plumbing', desc: 'Pool water circulation lines, inlet & outlet connections, drainage & overflow systems.' },
  { icon: '⚙️', title: 'Pump & Filtration', desc: 'Pump and filtration connections designed and executed with attention to flow.' },
];

const whyUs = [
  'Experienced & Professional Workmanship',
  'Proper Planning & Accurate Installation',
  'Clean & Neat Finishing',
  'Quality Plumbing Materials',
  'Customer Satisfaction Is Our Priority',
];

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>Our Core Services</h2>
        <p className={styles.subtitle}>
          With 30 years of professional plumbing experience, we provide carefully planned
          plumbing work with emphasis on accurate installation, clean finishing and
          dependable connections.
        </p>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.icon}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.whyBox}>
          <h3 className={styles.whyTitle}>Why Clients Choose Us</h3>
          <div className={styles.whyGrid}>
            {whyUs.map((w, i) => (
              <div key={i} className={styles.whyItem}>
                <span className={styles.check}>✓</span>
                {w}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}