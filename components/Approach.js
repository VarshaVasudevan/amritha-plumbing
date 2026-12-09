import styles from './Approach.module.css';

const steps = [
  { num: '01', title: 'Planning', desc: 'Careful planning and layout design before any installation begins.' },
  { num: '02', title: 'Accurate Installation', desc: 'Precise installation with proper pressure & drainage planning.' },
  { num: '03', title: 'Testing & Connections', desc: 'Thorough testing of all connections for reliable operation.' },
  { num: '04', title: 'Clean Finishing', desc: 'Clean and neat finishing for a perfect final result.' },
];

export default function Approach() {
  return (
    <section id="approach" className={styles.section}>
      <div className="container">
        <h2 className={styles.title}>Our Approach</h2>
        <p className={styles.subtitle}>
          From planning to perfect execution — every project follows a proven process.
        </p>
        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div key={i} className={styles.step}>
              <div className={styles.num}>{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}