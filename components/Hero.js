'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

const heroImages = [
  '/images/hero/image1.jpeg',
  '/images/hero/image2.jpeg',
  '/images/hero/image3.jpeg',
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000); // Changes image every 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.bgGlow}></div>
      <div className="container">
        <div className={styles.content}>
          
          <div className={styles.badge}>⭐ 30 Years of Professional Experience</div>
          
          <h1 className={styles.title}>
            Professional <span>Plumbing</span> Works
          </h1>
          
          <p className={styles.subtitle}>
            Quality • Precision • Perfect Finish. A professional plumbing service for
            clients who value planning, precision and a clean, reliable finish.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className={styles.primaryBtn}>
              Get in Touch
            </a>
            <a href="tel:+919746172842" className={styles.secondaryBtn}>
              📞 9746 172842
            </a>
          </div>

          {/* SLIDER SECTION */}
          <div className={styles.heroImageWrap}>
            {heroImages.map((img, index) => (
              <div
                key={img}
                // Changed to use a single combined class for the active state
                className={index === currentIndex ? styles.slideActive : styles.slide}
              >
                <Image
                  src={img}
                  alt={`Premium Bathroom Installation ${index + 1}`}
                  fill
                  priority={index === 0} // Preload the first image
                  sizes="(max-width: 768px) 100vw, 800px"
                  className={styles.heroImage}
                />
              </div>
            ))}
            
            {/* Slider Dots */}
            <div className={styles.dots}>
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${
                    index === currentIndex ? styles.dotActive : ''
                  }`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <strong>30+</strong>
              <span>Years Experience</span>
            </div>
            <div className={styles.stat}>
              <strong>500+</strong>
              <span>Projects Done</span>
            </div>
            <div className={styles.stat}>
              <strong>100%</strong>
              <span>Satisfaction</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}